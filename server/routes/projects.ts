import { Router, type Request, type Response } from 'express';
import { createProject, listProjects, removeProject } from '../db';
import type { ProjectCategory } from '../models/Project';

const router = Router();

function isValidHttpUrl(value: string): boolean {
  if (!value) return true;
  if (value.startsWith('#')) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

router.get('/', async (_req: Request, res: Response) => {
  try {
    const projects = await listProjects();
    res.status(200).json({ projects });
  } catch (error) {
    console.error('GET /api/projects error:', error);
    res.status(500).json({ error: 'Unable to fetch projects at this time.' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      title,
      category,
      description,
      techStack,
      githubUrl,
      liveUrl,
      timeframe,
      organization,
    } = req.body ?? {};

    if (typeof title !== 'string' || title.trim().length < 2 || title.trim().length > 120) {
      res.status(400).json({ error: 'Project title must be between 2 and 120 characters.' });
      return;
    }

    if (typeof description !== 'string' || description.trim().length < 10 || description.trim().length > 1000) {
      res.status(400).json({ error: 'Project description must be between 10 and 1000 characters.' });
      return;
    }

    const normalizedCategory: ProjectCategory =
      category === 'Completed Project' ? 'Completed Project' : 'Future Plans';

    const normalizedStack: string[] = Array.isArray(techStack)
      ? techStack.map((item) => String(item).trim()).filter(Boolean).slice(0, 10)
      : typeof techStack === 'string'
        ? techStack
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean)
            .slice(0, 10)
        : [];

    const cleanGithub = typeof githubUrl === 'string' ? githubUrl.trim() : '';
    const cleanLive = typeof liveUrl === 'string' ? liveUrl.trim() : '';

    if (!isValidHttpUrl(cleanGithub) || !isValidHttpUrl(cleanLive)) {
      res.status(400).json({ error: 'GitHub and live demo URLs must start with http:// or https://.' });
      return;
    }

    const created = await createProject({
      title: title.trim(),
      category: normalizedCategory,
      description: description.trim(),
      techStack: normalizedStack,
      githubUrl: cleanGithub,
      liveUrl: cleanLive,
      timeframe: typeof timeframe === 'string' && timeframe.trim() ? timeframe.trim().slice(0, 60) : undefined,
      organization: typeof organization === 'string' ? organization.trim().slice(0, 100) : '',
    });

    res.status(201).json({ project: created });
  } catch (error) {
    console.error('POST /api/projects error:', error);
    res.status(500).json({ error: 'Unable to save project at this time.' });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id ?? '').trim();
    if (!id) {
      res.status(400).json({ error: 'Project ID is required.' });
      return;
    }
    const deleted = await removeProject(id);
    if (!deleted) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.status(200).json({ deleted: true, id });
  } catch (error) {
    console.error('DELETE /api/projects/:id error:', error);
    res.status(500).json({ error: 'Unable to delete project at this time.' });
  }
});

export default router;
