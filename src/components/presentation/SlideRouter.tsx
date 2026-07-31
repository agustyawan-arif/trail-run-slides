import React from 'react';
import { SlideContent } from '@/data/slides';

import { Slide1Cover } from '../slides/Slide1Cover';
import { Slide2WhatComesToMind } from '../slides/Slide2WhatComesToMind';
import { Slide3Comparison } from '../slides/Slide3Comparison';
import { Slide4DistanceNotSame } from '../slides/Slide4DistanceNotSame';
import { Slide5WhatMakesItHard } from '../slides/Slide5WhatMakesItHard';
import { Slide6ElevationCiticon } from '../slides/Slide6ElevationCiticon';
import { Slide7RouteShape } from '../slides/Slide7RouteShape';
import { Slide8PaceIsALie } from '../slides/Slide8PaceIsALie';
import { Slide9PowerHiking } from '../slides/Slide9PowerHiking';
import { Slide10BasicPrep } from '../slides/Slide10BasicPrep';
import { Slide11Gear } from '../slides/Slide11Gear';
import { Slide12Navigation } from '../slides/Slide12Navigation';
import { Slide13Fueling } from '../slides/Slide13Fueling';
import { Slide14Levels } from '../slides/Slide14Levels';
import { Slide15BeforeRegister } from '../slides/Slide15BeforeRegister';
import { Slide16ITRA } from '../slides/Slide16ITRA';
import { Slide17MyFirstRace } from '../slides/Slide17MyFirstRace';
import { Slide18RaceDay } from '../slides/Slide18RaceDay';
import { Slide19Memories } from '../slides/Slide19Memories';
import { Slide20HardestPoint } from '../slides/Slide20HardestPoint';
import { Slide21FullCircle } from '../slides/Slide21FullCircle';
import { Slide22MythVsFact } from '../slides/Slide22MythVsFact';
import { SlideHeader } from '../ui/SlideHeader';

export const SlideRouter = ({ slide }: { slide: SlideContent }) => {
  const isFullBleed = ['1-cover', '3-what-is-it', '9-power-hiking', '11-gear', '17-my-first-race', '19-memories', '20-hardest-point', '21-full-circle'].includes(slide.id);

  const content = (() => {
    switch (slide.id) {
      case '1-cover': return <Slide1Cover slide={slide} />;
      case '2-what-comes-to-mind': return <Slide2WhatComesToMind slide={slide} />;
      case '3-what-is-it': return <Slide3Comparison slide={slide} />;
      case '4-10k-not-same': return <Slide4DistanceNotSame slide={slide} />;
      case '5-what-makes-it-hard': return <Slide5WhatMakesItHard slide={slide} />;
      case '6-elevation-citicon': return <Slide6ElevationCiticon slide={slide} />;
      case '7-route-shape': return <Slide7RouteShape slide={slide} />;
      case '8-pace-is-a-lie': return <Slide8PaceIsALie slide={slide} />;
      case '9-power-hiking': return <Slide9PowerHiking slide={slide} />;
      case '10-basic-prep': return <Slide10BasicPrep slide={slide} />;
      case '11-gear': return <Slide11Gear slide={slide} />;
      case '12-navigation': return <Slide12Navigation slide={slide} />;
      case '13-fueling': return <Slide13Fueling slide={slide} />;
      case '14-levels': return <Slide14Levels slide={slide} />;
      case '15-before-register': return <Slide15BeforeRegister slide={slide} />;
      case '16-itra': return <Slide16ITRA slide={slide} />;
      case '17-my-first-race': return <Slide17MyFirstRace slide={slide} />;
      case '18-race-day': return <Slide18RaceDay slide={slide} />;
      case '19-memories': return <Slide19Memories slide={slide} />;
      case '20-hardest-point': return <Slide20HardestPoint slide={slide} />;
      case '21-full-circle': return <Slide21FullCircle slide={slide} />;
      case '22-myth-vs-fact': return <Slide22MythVsFact slide={slide} />;
      default:
        return (
          <div className="flex flex-col h-full w-full">
            <SlideHeader title={slide.title || "Untitled"} subtitle={slide.subtitle} />
            <div className="flex-1 flex items-center justify-center text-stone">
              Slide content missing or not found for {slide.id}
            </div>
          </div>
        );
    }
  })();

  if (isFullBleed) {
    return content;
  }

  return (
    <div className="w-full h-full p-8 md:p-16 lg:p-24 flex flex-col justify-center">
      <div className="w-full h-full max-w-7xl mx-auto relative flex flex-col">
        {content}
      </div>
    </div>
  );
};
