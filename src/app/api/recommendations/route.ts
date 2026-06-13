import { NextRequest, NextResponse } from 'next/server';
import { perfumes } from '@/lib/perfume-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { answers } = body as { answers: Record<string, string> };

    if (!answers || typeof answers !== 'object') {
      return NextResponse.json(
        { error: 'Answers object is required' },
        { status: 400 }
      );
    }

    const scores = perfumes.map((perfume) => {
      let score = 0;

      if (answers.gender === 'male') {
        if (['noir-absolu', 'oud-mystique', 'sable-dore', 'ambre-royal'].includes(perfume.id)) {
          score += 2;
        }
      } else if (answers.gender === 'female') {
        if (['rose-eternelle', 'velours-blanc'].includes(perfume.id)) {
          score += 2;
        }
      }

      if (answers.personality === 'bold') {
        score += perfume.dna.intensity / 50;
        if (['noir-absolu', 'oud-mystique'].includes(perfume.id)) score += 2;
      } else if (answers.personality === 'elegant') {
        score += perfume.dna.sophistication / 50;
        if (['rose-eternelle', 'velours-blanc'].includes(perfume.id)) score += 2;
      } else if (answers.personality === 'mysterious') {
        score += perfume.dna.sophistication / 50;
        if (['oud-mystique', 'noir-absolu'].includes(perfume.id)) score += 2;
      } else if (answers.personality === 'warm') {
        score += perfume.dna.sweetness / 50;
        if (['ambre-royal', 'rose-eternelle'].includes(perfume.id)) score += 2;
      }

      if (answers.occasion === 'evening') {
        score += perfume.dna.projection / 50;
      } else if (answers.occasion === 'daily') {
        score += (100 - perfume.dna.intensity) / 50;
      } else if (answers.occasion === 'intimate') {
        score += perfume.dna.longevity / 50;
      } else if (answers.occasion === 'power') {
        score += perfume.dna.projection / 50 + perfume.dna.intensity / 50;
      }

      if (answers.climate === 'cold') {
        if (perfume.dna.sweetness > 50) score += 1.5;
      } else if (answers.climate === 'warm') {
        if (perfume.dna.freshness > 40) score += 1.5;
      } else if (answers.climate === 'mild') {
        if (perfume.family.includes('Floral')) score += 1.5;
      }

      if (answers.impression === 'unforgettable') {
        score += perfume.dna.sophistication / 40;
      } else if (answers.impression === 'sophisticated') {
        score += perfume.dna.sophistication / 40;
      } else if (answers.impression === 'approachable') {
        score += (100 - perfume.dna.intensity) / 40;
      } else if (answers.impression === 'commanding') {
        score += (perfume.dna.projection + perfume.dna.intensity) / 80;
      }

      return { perfume, score };
    });

    scores.sort((a, b) => b.score - a.score);
    const recommendations = scores.slice(0, 3).map((s) => s.perfume.id);

    return NextResponse.json({
      recommendations,
      scores: scores.slice(0, 3).map((s) => ({
        id: s.perfume.id,
        name: s.perfume.name,
        score: Math.round(s.score * 10) / 10,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}