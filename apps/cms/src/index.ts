import { errors } from "@strapi/utils";
import type { Core, Schema } from "@strapi/strapi";

const statisticUid = "api::statistic.statistic";
const storyUid = "api::story.story";
const investigatorUid = "api::investigator.investigator";
const policyUid = "api::policy.policy";
const newsPostUid = "api::news-post.news-post";
const eventUid = "api::event.event";
const resourceUid = "api::resource.resource";

const statisticProvenanceFields = [
  "label",
  "value",
  "unit",
  "definition",
  "period",
  "geography",
  "source",
  "dataOwner",
  "validatedOn",
  "reviewOn",
];

const roleDefinitions = [
  {
    name: "Editor",
    code: "apin-editor",
    description: "Creates and edits draft website content.",
    actions: [
      "plugin::content-manager.explorer.create",
      "plugin::content-manager.explorer.read",
      "plugin::content-manager.explorer.update",
    ],
    maySetApprovalStatus: false,
  },
  {
    name: "Reviewer",
    code: "apin-reviewer",
    description: "Reviews content as its content owner.",
    actions: [
      "plugin::content-manager.explorer.read",
      "plugin::content-manager.explorer.update",
    ],
    maySetApprovalStatus: true,
  },
  {
    name: "Approver",
    code: "apin-approver",
    description: "Approves content on behalf of the Editorial Board and publishes it.",
    actions: [
      "plugin::content-manager.explorer.read",
      "plugin::content-manager.explorer.update",
      "plugin::content-manager.explorer.publish",
    ],
    maySetApprovalStatus: true,
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPresent(value: unknown): boolean {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  return value !== undefined && value !== null;
}

function assertImageAltText(
  strapi: Core.Strapi,
  attributes: Record<string, { type: string; [key: string]: unknown }>,
  values: Record<string, unknown>,
  parentPath = "",
): void {
  for (const [name, attribute] of Object.entries(attributes)) {
    const path = parentPath ? `${parentPath}.${name}` : name;
    const value = values[name];

    if (
      attribute.type === "media" &&
      Array.isArray(attribute.allowedTypes) &&
      attribute.allowedTypes.includes("images") &&
      isPresent(value)
    ) {
      const altText = values[`${name}AltText`];
      if (!isPresent(altText)) {
        throw new errors.ValidationError(`Image "${path}" requires alt text.`);
      }
    }

    if (String(attribute.type) === "component" && isRecord(value)) {
      const componentUid = attribute.component;
      if (typeof componentUid === "string") {
        const component = componentUid in strapi.components
          ? strapi.components[componentUid as keyof typeof strapi.components]
          : undefined;
        if (component) {
          assertImageAltText(strapi, component.attributes, value, path);
        }
      }
    }

    if (String(attribute.type) === "dynamiczone" && Array.isArray(value)) {
      for (const componentValue of value) {
        if (!isRecord(componentValue) || typeof componentValue.__component !== "string") {
          continue;
        }
        const componentUid = componentValue.__component;
        const component = componentUid in strapi.components
          ? strapi.components[componentUid as keyof typeof strapi.components]
          : undefined;
        if (component) {
          assertImageAltText(
            strapi,
            component.attributes,
            componentValue,
            `${path}.${componentValue.__component}`,
          );
        }
      }
    }
  }
}

function assertPublishable(
  strapi: Core.Strapi,
  uid: string,
  contentType: Schema.ContentType,
  document: Record<string, unknown>,
): void {
  const metadata = isRecord(document.metadata) ? document.metadata : {};
  if (metadata.approvalStatus !== "approved") {
    throw new errors.ValidationError("Content must be approved before it can be published.");
  }

  if (uid === statisticUid) {
    const missingFields = statisticProvenanceFields.filter(
      (field) => !isPresent(document[field]),
    );
    if (missingFields.length > 0) {
      throw new errors.ValidationError(
        `Statistic provenance is incomplete: ${missingFields.join(", ")}.`,
      );
    }
  }

  if (uid === storyUid && document.consentConfirmed !== true) {
    throw new errors.ValidationError("Story consent must be confirmed before publishing.");
  }
  if (uid === investigatorUid && document.profileConsent !== true) {
    throw new errors.ValidationError("Investigator profile consent must be confirmed before publishing.");
  }
  if (uid === policyUid && !isPresent(document.reviewDate)) {
    throw new errors.ValidationError("Policy review date is required before publishing.");
  }
  if (uid === policyUid && !isPresent(document.file)) {
    throw new errors.ValidationError("A policy file is required before publishing.");
  }
  if (uid === newsPostUid && !isPresent(document.date)) {
    throw new errors.ValidationError("A news post date is required before publishing.");
  }
  if (uid === eventUid && !isPresent(document.startDate)) {
    throw new errors.ValidationError("An event start date is required before publishing.");
  }
  if (uid === resourceUid && !isPresent(document.file)) {
    throw new errors.ValidationError("A resource file is required before publishing.");
  }

  if (uid === 'api::website-page.website-page') {
    if (typeof document.route !== 'string' || !/^\/(?!\/)[a-z0-9/_%-]+$/.test(document.route)) throw new errors.ValidationError('A valid internal page route is required.');
    if (document.route.startsWith('/stories/') && document.consentConfirmed !== true) throw new errors.ValidationError('Confirm story consent before publishing.');
    if (Array.isArray(document.contentBlocks)) for (const block of document.contentBlocks) {
      if (!isRecord(block)) continue;
      if (block.type === 'image' && (typeof block.src !== 'string' || !block.src.startsWith('/assets/') || !isPresent(block.alt))) throw new errors.ValidationError('Images require a local /assets/ path and alternative text.');
      if (block.type === 'link' && (typeof block.href !== 'string' || !/^(\/(?!\/)|https:\/\/|mailto:|tel:|#)/.test(block.href))) throw new errors.ValidationError('Use a safe internal or HTTPS link.');
    }
  }
  assertImageAltText(strapi, contentType.attributes, document);
}

function hasApproverRole(strapi: Core.Strapi): boolean {
  const user = strapi.requestContext.get()?.state?.user;
  return (
    user?.isSuperAdmin === true ||
    user?.roles?.some(
      (role: { code?: string }) =>
        role.code === "apin-approver" || role.code === "strapi-super-admin",
    ) === true
  );
}

function hasReviewerRole(strapi: Core.Strapi): boolean {
  const user = strapi.requestContext.get()?.state?.user;
  return (
    user?.isSuperAdmin === true ||
    user?.roles?.some(
      (role: { code?: string }) =>
        role.code === "apin-reviewer" ||
        role.code === "apin-approver" ||
        role.code === "strapi-super-admin",
    ) === true
  );
}

async function configureEditorialRoles(strapi: Core.Strapi): Promise<void> {
  const roleService = strapi.service("admin::role");
  const permissionService = strapi.service("admin::permission");
  const contentTypeService = strapi.service("admin::content-type");
  const contentTypeActions = permissionService.actionProvider
    .values()
    .filter((action: { section: string }) => action.section === "contentTypes");
  const availablePermissions = contentTypeService.getPermissionsWithNestedFields(
    contentTypeActions,
    {
      restrictedSubjects: Object.values(strapi.contentTypes)
        .filter((contentType) => contentType?.pluginOptions?.["content-manager"]?.visible === false)
        .map((contentType) => contentType.uid),
    },
  );

  for (const roleDefinition of roleDefinitions) {
    let role = await roleService.findOne({ name: roleDefinition.name });
    if (!role) {
      role = await roleService.create({
        name: roleDefinition.name,
        code: roleDefinition.code,
        description: roleDefinition.description,
      });
    }

    const contentPermissions = availablePermissions
      .filter((permission: { action: string }) =>
        roleDefinition.actions.includes(permission.action),
      )
      .map((permission: { action: string; properties?: { fields?: string[] } }) => {
        if (
          !roleDefinition.maySetApprovalStatus &&
          ["plugin::content-manager.explorer.create", "plugin::content-manager.explorer.update"].includes(
            permission.action,
          ) &&
          permission.properties?.fields
        ) {
          permission.properties.fields = permission.properties.fields.filter(
            (field) => field !== "metadata.approvalStatus",
          );
        }
        return permission;
      });

    const uploadPermissions = [
      "plugin::upload.read",
      "plugin::upload.configure-view",
      "plugin::upload.assets.create",
      "plugin::upload.assets.update",
      "plugin::upload.assets.download",
      "plugin::upload.assets.copy-link",
    ].map((action) => ({ action, conditions: [] }));

    await roleService.assignPermissions(role.id, [...contentPermissions, ...uploadPermissions]);
  }
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.documents.use(async (context, next) => {
      if (context.action === "create" || context.action === "update") {
        if (context.uid.startsWith('api::') && Reflect.get(context.params, 'status') === 'published') {
          throw new errors.ValidationError('Save the draft, then use Publish so editorial checks run.');
        }
        const data = context.params.data;
        const metadata = isRecord(data) ? Reflect.get(data, "metadata") : undefined;
        if (isRecord(data)) {
          assertImageAltText(strapi, context.contentType.attributes, data);
        }
        if (
          isRecord(metadata) &&
          metadata.approvalStatus === "approved" &&
          !hasApproverRole(strapi)
        ) {
          throw new errors.ForbiddenError("Only an Approver can approve content.");
        }
        if (
          isRecord(metadata) &&
          metadata.approvalStatus === "in-review" &&
          !hasReviewerRole(strapi)
        ) {
          throw new errors.ForbiddenError("Only a Reviewer or Approver can submit content for review.");
        }
      }

      if (context.action !== "publish" || !context.uid.startsWith("api::")) {
        return next();
      }

      if (!hasApproverRole(strapi)) {
        throw new errors.ForbiddenError("Only an Approver can publish content.");
      }

      const document = await strapi.documents(context.uid).findOne({
        documentId: context.params.documentId,
        status: "draft",
        populate: "*",
      });
      if (!document) {
        throw new errors.ValidationError("The draft could not be found for publication.");
      }

      assertPublishable(strapi, context.uid, context.contentType, document);
      return next();
    });
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await configureEditorialRoles(strapi);
    if (process.env.APIN_IMPORT_MIGRATION === 'true') {
      const { importWebsite } = await import('./utils/import-website');
      await importWebsite(strapi);
    }

    if (process.env.APIN_SEED_PLACEHOLDERS === "true") {
      const { seedPlaceholders } = await import("./utils/seed-placeholders");
      await seedPlaceholders(strapi);
    }
  },
};
