import { app, extensions } from '@wix/astro/builders';

import hadasPanel from './extensions/site/widgets/hadas-panel/hadas-panel.extension.ts';
import hadasPanelPanel from './extensions/site/widgets/hadas-panel/panel.extension.ts';

export default app()
.use(hadasPanel)
.use(hadasPanelPanel);