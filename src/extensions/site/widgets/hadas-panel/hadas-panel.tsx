import type { FC } from 'react';

interface Props {
  id: string;
  className: string;
  title: string;
  subtitle: string;
  showButton: boolean;
}

const Component: FC<Props> = (props) => {
  return (
    <div className={`hadas-panel ${props.className}`} id={props.id}>
      <h2>{props.title}</h2>
      <p>{props.subtitle}</p>
      {props.showButton && <button>Click Me</button>}
    </div>
  );
};

export default Component;
