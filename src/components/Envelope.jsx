import React from 'react';

export default function Envelope({ isOpening, onOpen }) {
  return (
    <div className={`envelope-stage ${isOpening ? 'envelope-stage--opening' : ''}`}>
      <button
        type="button"
        className="envelope-button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Open the birthday letter envelope"
      >
        <div className="envelope__body">
          <div className="envelope__letter-peek" aria-hidden="true">
            <span className="envelope__peek-line envelope__peek-line--short" />
            <span className="envelope__peek-line envelope__peek-line--med" />
            <span className="envelope__peek-line" />
            <span className="envelope__peek-line envelope__peek-line--med" />
          </div>
          <div className="envelope__front" aria-hidden="true">
            <span className="envelope__front-left" />
            <span className="envelope__front-right" />
            <span className="envelope__front-bottom" />
          </div>
        </div>

        <span className="envelope__flap" aria-hidden="true" />
        <span className="envelope__seal" aria-hidden="true">
          ♡
        </span>
      </button>
    </div>
  );
}
