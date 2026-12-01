import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { TECH_CATEGORIES, TECH_ITEMS } from '../data/techStack';
import { PROJECTS } from '../data/projectsData';
import techAudioTimestamps from '../data/techAudioTimestamps.json';

const rootDir = path.resolve(import.meta.dirname, '../..');

describe('Tech stack knowledge base and Edge-TTS audio parity', () => {
  it('defines 5 languages and 18 tools across 5 structured categories with proper Spanish diacritics', () => {
    expect(TECH_CATEGORIES.length).toBe(5);
    const langs = TECH_ITEMS.filter((item) => item.category === 'lenguajes');
    const tools = TECH_ITEMS.filter((item) => item.category !== 'lenguajes');
    expect(langs).toHaveLength(5);
    expect(tools).toHaveLength(18);

    const projectById = new Map(PROJECTS.map((p) => [p.id, p]));
    const internalTargets = new Set(['portafolio', 'trayectoria']);

    for (const item of TECH_ITEMS) {
      expect(item.slug).toBeTruthy();
      expect(item.whatIKnow.length).toBeGreaterThanOrEqual(2);
      expect(item.whatItIsFor.length).toBeGreaterThan(20);
      expect(item.whenToUse.length).toBeGreaterThan(20);
      expect(item.spokenScript.length).toBeGreaterThan(30);
      expect(item.relatedProjectIds.length).toBeGreaterThanOrEqual(1);

      // Check bidirectional TechLab <-> Projects consistency
      for (const relId of item.relatedProjectIds) {
        if (internalTargets.has(relId)) continue;
        const proj = projectById.get(relId);
        expect(proj, `${item.slug} references unknown target ${relId}`).toBeDefined();
        expect(
          proj.techSlugs,
          `Project ${relId} is missing techSlug ${item.slug}`
        ).toContain(item.slug);
      }
    }

    // Spot check restored Spanish diacritics
    expect(TECH_ITEMS[0].spokenScript).toMatch(/Úsalo|programación|módulos/i);
  });

  it('pairs every tech item with a mastered MP3 track and bounded word timestamps', () => {
    for (const item of TECH_ITEMS) {
      const ts = techAudioTimestamps[item.slug];
      expect(ts, `Missing timestamps for ${item.slug}`).toBeDefined();
      expect(ts.duration).toBeGreaterThan(3);
      expect(ts.durationInFrames).toBeGreaterThan(90);
      expect(ts.words.length).toBeGreaterThan(5);
      const lastWord = ts.words[ts.words.length - 1];
      expect(lastWord.end).toBeLessThanOrEqual(ts.duration);

      const audioFile = path.join(rootDir, 'public', item.audioSrc.replace(/^\//, ''));
      expect(fs.existsSync(audioFile), `Missing audio file ${audioFile}`).toBe(true);
    }
  });
});
