import { app, extensions } from '@wix/astro/builders';

export default app()
  .use(
    extensions.siteComponent({
      id: 'eab66a03-abfb-41f5-88b8-3cdcefc40c9e',
      type: 'Hadash7PanelTest.Button',
      description: 'My Button Component',
      editorElement: {
        data: {
          text: {
            dataType: 'text',
            defaultValue: 'Text',
            displayName: 'Text',
            text: {},
          },
        },
        displayName: 'Button',
        selector: '.button',
      },
      resources: {
        client: {
          componentUrl: './extensions/button/component.tsx',
        },
      },
    })
  );