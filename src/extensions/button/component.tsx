import React from 'react';
import type { FC } from 'react';
import s from './styles.module.css';

interface Props {
  id: string;
  className: string;
  text?: string;
}

const Button: FC<Props> = (props) => {
  return (
    <div className={props.className} id={props.id}>
      <button className={`btn ${s.btn}`}>
        <span className={`text ${s.text}`}>
          {props.text ?? '[Default] Click Me'}
        </span>
      </button>
    </div>
  );
};

export default Button;