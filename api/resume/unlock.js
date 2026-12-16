
import { get } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';
import { Readable } from 'node:stream';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      message: 'Method not allowed.',
    });
  }

  const expectedPassword = process.env.RESUME_PASSWORD;
  const submittedPassword =
    typeof req.body?.password === 'string'
      ? req.body.password
      : '';

  if (!expectedPassword) {
    return res.status(500).json({
      message: 'Résumé access is not configured.',
    });
  }

  const submitted = Buffer.from(submittedPassword);
  const expected = Buffer.from(expectedPassword);

  const passwordMatches =
    submitted.length === expected.length &&
    timingSafeEqual(submitted, expected);

  if (!passwordMatches) {
    return res.status(401).json({
      message: 'Incorrect password. Please try again.',
    });
  }

  try {
    const result = await get('Abigail Bravo_Resume.pdf', {
      access: 'private',
    });

    if (!result || result.statusCode !== 200 || !result.stream) {
      return res.status(404).json({
        message: 'Résumé file not found.',
      });
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'inline; filename="Abigail-Bravo-Resume.pdf"'
    );
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    return Readable.fromWeb(result.stream).pipe(res);
  } catch (error) {
    console.error('Résumé delivery error:', error);

    return res.status(500).json({
      message: 'Unable to retrieve the résumé right now.',
    });
  }
}
