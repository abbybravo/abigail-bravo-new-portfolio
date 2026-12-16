
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { timingSafeEqual } from 'node:crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  const submittedPassword =
    typeof req.body?.password === 'string' ? req.body.password : '';

  const expectedPassword = process.env.RESUME_PASSWORD;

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
    const resumePath = path.join(
      process.cwd(),
      'private',
      'Abigail Bravo_Apple_December 2026_Resume.pdf'
    );

    const pdf = await readFile(resumePath);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'inline; filename="Abigail Bravo_Apple_December 2026_Resume.pdf"'
    );
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    return res.status(200).send(pdf);
  } catch (error) {
    console.error('Résumé delivery error:', error);

    return res.status(500).json({
      message: 'Unable to retrieve the résumé right now.',
    });
  }
}
