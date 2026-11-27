import type { Core } from "@strapi/strapi";

const placeholderOwner = "[PLACEHOLDER: APIN content owner]";
const placeholderText = "[PLACEHOLDER: replace with approved APIN content]";
const placeholderMetadata = () => ({
  owner: placeholderOwner,
  approvalStatus: "draft" as const,
});

const seeds = [
  {
    uid: "api::capability.capability",
    data: {
      title: "[PLACEHOLDER: capability title]",
      slug: "placeholder-capability",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::programme.programme",
    data: {
      title: "[PLACEHOLDER: programme title]",
      slug: "placeholder-programme",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::research-study.research-study",
    data: {
      title: "[PLACEHOLDER: research study title]",
      slug: "placeholder-research-study",
      researchQuestion: placeholderText,
      status: "planned",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::news-post.news-post",
    data: {
      headline: "[PLACEHOLDER: news headline]",
      slug: "placeholder-news",
      category: "News",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::event.event",
    data: {
      title: "[PLACEHOLDER: event title]",
      slug: "placeholder-event",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::publication.publication",
    data: {
      title: "[PLACEHOLDER: publication title]",
      slug: "placeholder-publication",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::resource.resource",
    data: {
      title: "[PLACEHOLDER: resource title]",
      slug: "placeholder-resource",
      type: "Other",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::state.state",
    data: {
      name: "[PLACEHOLDER: state name]",
      slug: "placeholder-state",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::investigator.investigator",
    data: {
      name: "[PLACEHOLDER: investigator name]",
      role: "[PLACEHOLDER: investigator role]",
      profileConsent: false,
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::innovation.innovation",
    data: {
      title: "[PLACEHOLDER: innovation title]",
      slug: "placeholder-innovation",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::story.story",
    data: {
      type: "Story",
      headline: "[PLACEHOLDER: story headline]",
      slug: "placeholder-story",
      caption: "[PLACEHOLDER: image caption]",
      consentConfirmed: false,
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::person.person",
    data: {
      name: "[PLACEHOLDER: person name]",
      group: "Executive",
      metadata: placeholderMetadata(),
    },
  },
  {
    uid: "api::generic-page.generic-page",
    data: {
      title: "[PLACEHOLDER: page title]",
      slug: "placeholder-page",
      metadata: placeholderMetadata(),
    },
  },
] as const;

export async function seedPlaceholders(strapi: Core.Strapi): Promise<void> {
  for (const seed of seeds) {
    const existing = await strapi.documents(seed.uid).count({});
    if (existing > 0) {
      continue;
    }

    await strapi.documents(seed.uid).create({
      data: seed.data,
      status: "draft",
    });
    strapi.log.info(`Added draft placeholder for ${seed.uid}.`);
  }
}
