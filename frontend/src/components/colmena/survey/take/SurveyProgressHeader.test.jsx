import { afterEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

import SurveyProgressHeader from './SurveyProgressHeader.jsx';

describe('questionnaire theme access', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('aurora-theme');
  });

  it('lets a respondent activate dark mode while answering', () => {
    localStorage.setItem('aurora-theme', 'light');
    render(<SurveyProgressHeader studyName="Estudio de prueba" answered={1} total={3} />);
    expect(screen.getByText('1 / 3 respondidas')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Alternar tema oscuro' }));
    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem('aurora-theme')).toBe('dark');
  });
});
