import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * React renderer for AEM Core Component: Carousel (V1)
 * Consumes .model.json from com.adobe.cq.wcm.core.components.models.Carousel
 *
 * Model props:
 *   - :items {Object} - keyed child components (slides)
 *   - :itemsOrder {Array<string>} - ordered slide keys
 *   - activeItem {string} - initially active slide key
 *   - autoplay {boolean} - auto-advance slides
 *   - delay {number} - ms between auto-advance (default 5000)
 *   - autopauseDisabled {boolean} - keep autoplay on hover
 *   - id {string} - DOM id
 *   - children {ReactNode} - pre-rendered child components from AemPage recursion
 */

const SWIPE_THRESHOLD = 50;

const AemCarousel = (props) => {
  const {
    id,
    autoplay = false,
    delay = 5000,
    autopauseDisabled = false,
    children,
  } = props;

  const itemsOrder = props[':itemsOrder'] ?? [];
  const slideCount = itemsOrder.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  const goTo = useCallback((index) => {
    setActiveIndex((index + slideCount) % slideCount);
  }, [slideCount]);

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!autoplay || paused || slideCount <= 1) {
      return undefined;
    }

    const timer = setInterval(next, delay);
    return () => clearInterval(timer);
  }, [autoplay, paused, delay, next, slideCount]);

  const handleMouseEnter = () => {
    if (!autopauseDisabled) {
      setPaused(true);
    }
  };

  const handleMouseLeave = () => {
    setPaused(false);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;

    if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
      if (deltaX < 0) {
        next();
      } else {
        prev();
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      next();
    } else if (e.key === 'ArrowLeft') {
      prev();
    }
  };

  if (slideCount === 0) {
    return null;
  }

  const childArray = Array.isArray(children) ? children : [children].filter(Boolean);

  return (
    <div
      id={id}
      className="cmp-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Carousel"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Slides */}
      <div className="cmp-carousel__content">
        {childArray.map((child, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={itemsOrder[index] || index}
              className={`cmp-carousel__item${isActive ? ' cmp-carousel__item--active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${slideCount}`}
              aria-hidden={!isActive}
            >
              {child}
            </div>
          );
        })}
      </div>

      {/* Navigation controls */}
      {slideCount > 1 && (
        <div className="cmp-carousel__actions">
          <button
            type="button"
            className="cmp-carousel__action cmp-carousel__action--previous"
            aria-label="Previous slide"
            onClick={prev}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            className="cmp-carousel__action cmp-carousel__action--next"
            aria-label="Next slide"
            onClick={next}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {/* Indicators */}
      {slideCount > 1 && (
        <ol className="cmp-carousel__indicators" role="tablist">
          {itemsOrder.map((key, index) => (
            <li
              key={key}
              className={`cmp-carousel__indicator${index === activeIndex ? ' cmp-carousel__indicator--active' : ''}`}
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to slide ${index + 1}`}
            >
              <button
                type="button"
                className="cmp-carousel__indicator-btn"
                onClick={() => goTo(index)}
                tabIndex={index === activeIndex ? 0 : -1}
              />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default AemCarousel;
