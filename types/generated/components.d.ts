import type { Schema, Struct } from '@strapi/strapi';

export interface LayoutAboutChykSection extends Struct.ComponentSchema {
  collectionName: 'components_layout_about_chyk_sections';
  info: {
    displayName: 'About Chyk Section';
  };
  attributes: {
    content: Schema.Attribute.Blocks & Schema.Attribute.Required;
    Subheading: Schema.Attribute.Blocks;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutChykExistSection extends Struct.ComponentSchema {
  collectionName: 'components_layout_chyk_exist_sections';
  info: {
    displayName: 'Chyk Exist Section';
  };
  attributes: {
    content: Schema.Attribute.Blocks & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutChykLearnSection extends Struct.ComponentSchema {
  collectionName: 'components_layout_chyk_learn_sections';
  info: {
    displayName: 'Chyk Learn Section';
  };
  attributes: {
    content: Schema.Attribute.Blocks & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_layout_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    callToActionButtons: Schema.Attribute.Component<
      'shared.call-to-action-button',
      true
    >;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutMoreInfoSection extends Struct.ComponentSchema {
  collectionName: 'components_layout_more_info_sections';
  info: {
    displayName: 'More Info Section';
  };
  attributes: {
    callToActionLabel: Schema.Attribute.String;
    callToActionUrl: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutUpcomingClassesHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_upcoming_classes_headers';
  info: {
    displayName: 'Upcoming Classes Header';
  };
  attributes: {
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCallToActionButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_call_to_action_buttons';
  info: {
    displayName: 'Call To Action Button';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'layout.about-chyk-section': LayoutAboutChykSection;
      'layout.chyk-exist-section': LayoutChykExistSection;
      'layout.chyk-learn-section': LayoutChykLearnSection;
      'layout.hero-section': LayoutHeroSection;
      'layout.more-info-section': LayoutMoreInfoSection;
      'layout.upcoming-classes-header': LayoutUpcomingClassesHeader;
      'shared.call-to-action-button': SharedCallToActionButton;
    }
  }
}
