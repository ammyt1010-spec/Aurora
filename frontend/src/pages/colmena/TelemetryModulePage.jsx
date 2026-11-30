import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart3, BookOpen } from 'lucide-react';

import { listProjects } from '../../api/projects.js';
import { getActiveProjectId, setActiveProjectId } from '../../utils/activeProject.js';
import { LoadingState } from '../../components/ui/LoadingState.jsx';
import { Card } from '../../components/ui/Card.jsx';
import AdaptiveProjectTelemetryPage from './project/AdaptiveProjectTelemetryPage.jsx';

export default function TelemetryModulePage() {
  const navigate = useNavigate();
  const [selectedProjectId, setSelectedProjectId] = useState(() => getActiveProjectId());
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['telemetry-module-projects'],
    queryFn: () => listProjects({ page: 1, pageSize: 50 }),
  });

  if (isLoading) return <LoadingState label="Cargando telemetría en vivo..." />;

  const projects = data?.items ?? [];
  const storedId = selectedProjectId;
  if (storedId && !projects.some((project) => String(project.id) === String(storedId)) && isFetching) {
    return <LoadingState label="Abriendo la evaluación seleccionada..." />;
  }
  const miningProject = projects.find(
    (p) => p.id === 23 || (p.name && (p.name.toLowerCase().includes('san crist') || p.name.toLowerCase().includes('minera')))
  );
  const activeProject = projects.find((p) => String(p.id) === String(storedId)) || miningProject || projects[0];

  if (!activeProject) {
    return (
      <div className="colmena-page p-6 text-center space-y-4">
        <Card className="max-w-md mx-auto p-8 space-y-4 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber/10 text-amber">
            <BarChart3 size={32} />
          </div>
          <h2 className="text-base font-bold text-dark">No hay evaluaciones en recolección</h2>
          <p className="text-xs text-muted leading-relaxed">
            Para monitorear respuestas en tiempo real, solicita primero un instrumento desde el Catálogo de Instrumentos.
          </p>
          <Link to="/demo" className="text-xs font-bold text-cyan-700 underline dark:text-cyan-300">Ver demo sintético del tablero</Link>
          <button
            type="button"
            onClick={() => navigate('/colmena')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber text-dark font-bold text-xs shadow-sm transition hover:bg-amber-600"
          >
            <BookOpen size={16} />
            Ver Catálogo de Instrumentos
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col">
      <AdaptiveProjectTelemetryPage key={activeProject.id} overrideProjectId={activeProject.id}
        projects={projects} onProjectChange={(id) => { setSelectedProjectId(id); setActiveProjectId(id); }} />
    </div>
  );
}
