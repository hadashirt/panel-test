import { extensions } from '@wix/astro/builders';

export default extensions.siteComponent({
  id: 'b538470d-a51c-49fe-91e1-d2d965fefa87',
  description: 'hadas-panel',
  type: 'Hadash7PanelTest.Button',
  editorElement: {
    displayName: 'hadas-panel',
    selector:  '.hadas-panel',
    data: {
      title: {
        dataType: 'text',
        displayName: 'Title',
        defaultValue: 'Hello World',
      },
      subtitle: {
        dataType: 'text',
        displayName: 'Subtitle',
        defaultValue: 'This is my component',
      },
      showButton: {
        dataType: 'booleanValue',
        displayName: 'Show Button',
        defaultValue: true,
      },
    },
    customActions: {
      settings: {
        displayName: 'Settings',
        execution: {
          actionType: 'panel',
          panel: {
            panelType: 'panelId',
            panelId: '83950415-79f0-4666-a9aa-7cbd8a940f04',
          },
        },
      },
    },
  },
  resources: {
    client: {
      componentUrl:  './extensions/site/widgets/hadas-panel/hadas-panel.tsx',
    }
  }
});
