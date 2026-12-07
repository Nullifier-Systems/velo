import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Welcome',
    },
    {
      type: 'doc',
      id: 'introduction',
      label: 'What is Velo?',
    },
    {
      type: 'doc',
      id: 'how-it-works',
      label: 'How It Works',
    },
    {
      type: 'category',
      label: 'For Users',
      items: [
        'users/sending',
        'users/claiming',
        'users/security',
      ],
    },
    {
      type: 'category',
      label: 'For Agents',
      items: [
        'agents/getting-started',
        'agents/verification',
        'agents/claims',
        'agents/best-practices',
      ],
    },
    {
      type: 'category',
      label: 'For Developers',
      items: [
        'development',
        'developers/sdk-integration',
        'api',
        'smart-contracts',
        'testing',
      ],
    },
    {
      type: 'category',
      label: 'Architecture',
      items: [
        'architecture',
        'request-flow',
        'contracts/escrow-mechanics',
        'contracts/payment-gating',
        'scaling-plan',
      ],
    },
    {
      type: 'category',
      label: 'Contributing',
      items: [
        'contributing',
        'security',
        'roadmap',
      ],
    },
  ],
};

export default sidebars;
