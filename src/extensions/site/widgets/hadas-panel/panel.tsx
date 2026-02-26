import type { FC } from 'react';
import { element } from '@wix/editor';

const Panel: FC = () => {
  const handleGetData = async () => {
    const data = await element.getData();
    console.log('Component data:', data);
  };

  const handleSetTitle = async () => {
    await element.setData({ title: 'Updated from panel!' });
  };

  const handleSetSubtitle = async () => {
    await element.setData({ subtitle: 'Subtitle set from panel' });
  };

  const handleToggleButton = async () => {
    const data = await element.getData();
    await element.setData({ showButton: !data.showButton });
  };

  return (
    <div style={{ padding: '16px', fontFamily: 'sans-serif' }}>
      <h3>Hadas Panel</h3>
      <p>Use this panel to control your component.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button onClick={handleGetData}>Get Data</button>
        <button onClick={handleSetTitle}>Set Title</button>
        <button onClick={handleSetSubtitle}>Set Subtitle</button>
        <button onClick={handleToggleButton}>Toggle Button</button>
      </div>
    </div>
  );
};

export default Panel;
