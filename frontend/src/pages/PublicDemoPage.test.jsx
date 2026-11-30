import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import PublicDemoPage from './PublicDemoPage.jsx';

describe('public synthetic demo', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('opens without credentials, filters the synthetic dashboard and labels the limits', () => {
    render(<MemoryRouter><PublicDemoPage /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Explora Aurora con datos sintéticos.' })).toBeInTheDocument();
    expect(screen.getByText('220')).toBeInTheDocument();
    expect(screen.getByText(/umbral visual del demo/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Área'), { target: { value: 'Operaciones' } });
    expect(screen.getByText('55')).toBeInTheDocument();
  });

  it('lets visitors try controls without submitting and inspect an illustrative report', () => {
    vi.stubGlobal('print', vi.fn());
    render(<MemoryRouter><PublicDemoPage /></MemoryRouter>);
    fireEvent.click(screen.getByRole('tab', { name: 'Preguntas' }));
    expect(screen.getByText(/no ítems oficiales CENSOPAS/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Opción A' }));
    expect(screen.getByText('1 de 3 ejemplos probados')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Informe' }));
    expect(screen.getByText(/MUESTRA SINTÉTICA · NO OFICIAL/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Imprimir \/ guardar PDF de muestra/ }));
    expect(window.print).toHaveBeenCalledOnce();
  });
});
