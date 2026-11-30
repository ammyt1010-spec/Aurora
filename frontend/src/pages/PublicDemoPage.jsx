import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, FileText, RotateCcw, ShieldCheck, SlidersHorizontal } from 'lucide-react';

import { BrandLogo } from '../brand/BrandLogo.jsx';
import SurveyQuestionRenderer from '../components/colmena/survey/take/SurveyQuestionRenderer.jsx';
import ThemeToggle from '../components/ui/ThemeToggle.jsx';
import { buildSurveyThemeVars, resolveSurveyTheme } from '../design/surveyThemes.js';
import {
  DEMO_AREAS, makeSyntheticResponses, summarizeSynthetic, SYNTHETIC_INVITED,
} from '../demo/syntheticScenario.js';
import './PublicDemoPage.css';

const RESPONSES = { MEDIUM: makeSyntheticResponses('MEDIUM'), SHORT: makeSyntheticResponses('SHORT') };
const SURVEY_THEME = buildSurveyThemeVars(resolveSurveyTheme());
const SAMPLE_QUESTIONS = [
  {
    id: 'sample-choice', question_type: 'SINGLE_CHOICE',
    question_text: 'Ejemplo de selección única: elige una opción para ver cómo responde el formulario.',
    options: [{ id: 1, label: 'Opción A' }, { id: 2, label: 'Opción B' }, { id: 3, label: 'Opción C' }],
  },
  {
    id: 'sample-scale', question_type: 'LIKERT',
    question_text: 'Ejemplo de escala: selecciona una categoría de respuesta.',
    options: [
      { id: 1, label: 'Nunca' }, { id: 2, label: 'Pocas veces' },
      { id: 3, label: 'A veces' }, { id: 4, label: 'Muchas veces' }, { id: 5, label: 'Siempre' },
    ],
  },
  { id: 'sample-text', question_type: 'TEXT', question_text: 'Ejemplo de campo de texto de la interfaz.' },
];

function DemoDashboard({ summary, area, setArea, sex, setSex }) {
  return <section className="aurora-demo__workspace" aria-label="Tablero de datos sintéticos">
    <div className="aurora-demo__section-heading">
      <div><span className="aurora-demo__eyebrow">01 / LECTURA EJECUTIVA</span><h2>Lo importante, a primera vista</h2><p>Filtra para detectar diferencias entre áreas y grupos. Las categorías son simuladas; no usan el baremo oficial.</p></div>
      <div className="aurora-demo__filters" aria-label="Filtros del tablero">
        <label>Área<select value={area} onChange={(event) => setArea(event.target.value)}><option>Todas</option>{DEMO_AREAS.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Sexo<select value={sex} onChange={(event) => setSex(event.target.value)}><option>Todos</option><option>Mujeres</option><option>Hombres</option></select></label>
      </div>
    </div>
    <div className="aurora-demo__metrics">
      <article><span>Respuestas sintéticas</span><strong>{summary.count}</strong><small>{area === 'Todas' && sex === 'Todos' ? `de ${SYNTHETIC_INVITED} trabajadores invitados` : 'en el segmento seleccionado'}</small></article>
      <article><span>Cobertura del escenario</span><strong>{Math.round(100 * RESPONSES.MEDIUM.length / SYNTHETIC_INVITED)}%</strong><small>220 respuestas / 250 invitaciones ficticias</small></article>
      <article className="aurora-demo__metric-focus"><span>Señales para revisar</span><strong>{summary.priorityCount}</strong><small>Dimensiones ≥25% desfavorable · umbral visual del demo</small></article>
    </div>
    <div className="aurora-demo__analysis">
      <article className="aurora-demo__panel">
        <div className="aurora-demo__panel-head"><h3>Distribución por dimensión</h3><span>% dentro del filtro</span></div>
        <div className="aurora-demo__dimension-list">
          {summary.dimensions.map((dimension) => <div className="aurora-demo__dimension" key={dimension.name}>
            <span>{dimension.name}</span>
            <div className="aurora-demo__stack" role="img" aria-label={`${dimension.name}: ${dimension.favorablePct}% favorable, ${dimension.intermediatePct}% intermedio y ${dimension.unfavorablePct}% desfavorable`}>
              <i className="good" style={{ width: `${dimension.favorable / (summary.count || 1) * 100}%` }} />
              <i className="mid" style={{ width: `${dimension.intermediate / (summary.count || 1) * 100}%` }} />
              <i className="risk" style={{ width: `${dimension.unfavorable / (summary.count || 1) * 100}%` }} />
            </div>
            <strong>{dimension.unfavorablePct}%</strong>
          </div>)}
        </div>
        <div className="aurora-demo__legend"><span><i className="good"/> Favorable</span><span><i className="mid"/> Intermedio</span><span><i className="risk"/> Desfavorable</span></div>
      </article>
      <article className="aurora-demo__panel aurora-demo__focus-panel">
        <span className="aurora-demo__eyebrow">FOCO DEL SEGMENTO</span>
        <strong className="aurora-demo__focus-value">{summary.focus.unfavorablePct}%</strong>
        <h3>{summary.focus.name}</h3>
        <p>Es la dimensión con mayor proporción desfavorable dentro del filtro actual. Una evaluación real requiere revisión profesional y la metodología aplicable.</p>
        <div className="aurora-demo__focus-note"><ShieldCheck size={17}/> Datos ficticios · ninguna persona real</div>
      </article>
    </div>
  </section>;
}

function DemoQuestionnaire() {
  const [answers, setAnswers] = useState({});
  return <section className="aurora-demo__workspace" aria-label="Vista ilustrativa de preguntas">
    <div className="aurora-demo__section-heading"><div><span className="aurora-demo__eyebrow">02 / EXPERIENCIA DEL TRABAJADOR</span><h2>Preguntas claras en cualquier tema</h2><p>Prueba los controles. Estos textos son ejemplos de interfaz, no ítems oficiales CENSOPAS.</p></div></div>
    <div className="survey-shell aurora-demo__survey" data-survey-skin="colmena" style={SURVEY_THEME}>
      <div className="survey-all">
        <div className="survey-all-hero"><span className="survey-all-kicker">MUESTRA DE INTERFAZ</span><h3 className="survey-all-title">Así responde una persona</h3><p className="survey-all-description">Tus elecciones aquí no se guardan ni se envían al servidor.</p></div>
        {SAMPLE_QUESTIONS.map((question, index) => <div className="survey-all-row" key={question.id}><div className="survey-grid">
          <div><span className="survey-label">Ejemplo {index + 1} de {SAMPLE_QUESTIONS.length}</span></div>
          <div className="flex flex-col gap-4"><p className="survey-question-text">{question.question_text}</p><SurveyQuestionRenderer question={question} value={answers[question.id]} onChange={(value) => setAnswers((current) => ({ ...current, [question.id]: value }))}/></div>
        </div></div>)}
        <div className="aurora-demo__survey-foot"><span>{Object.keys(answers).length} de {SAMPLE_QUESTIONS.length} ejemplos probados</span><button type="button" onClick={() => setAnswers({})}><RotateCcw size={15}/> Reiniciar vista</button></div>
      </div>
    </div>
  </section>;
}

function DemoReport({ summary, version, area, sex }) {
  return <section className="aurora-demo__workspace" aria-label="Informe sintético ilustrativo">
    <div className="aurora-demo__section-heading"><div><span className="aurora-demo__eyebrow">03 / DOCUMENTACIÓN</span><h2>De los datos al informe</h2><p>Vista ejecutiva imprimible para mostrar la estructura. No es un informe técnico emitido ni válido para SUNAFIL.</p></div><button type="button" className="aurora-demo__print" onClick={() => window.print()}><FileText size={17}/> Imprimir / guardar PDF de muestra</button></div>
    <article className="aurora-demo__paper" id="aurora-demo-report">
      <div className="aurora-demo__paper-top"><span>AURORA PROFESSIONAL</span><strong>MUESTRA SINTÉTICA · NO OFICIAL</strong></div>
      <p className="aurora-demo__paper-kicker">INFORME EJECUTIVO ILUSTRATIVO</p>
      <h3>Riesgos psicosociales<br/>Escenario minero ficticio</h3>
      <p className="aurora-demo__paper-subtitle">CENSOPAS-COPSOQ · versión {version === 'SHORT' ? 'corta' : 'media'} · Empresa ficticia Aurora Minería S.A.C. · Segmento: {area} / {sex}</p>
      <div className="aurora-demo__paper-stats"><div><span>Respuestas</span><strong>{summary.count}</strong></div><div><span>Dimensiones mostradas</span><strong>{summary.dimensions.length}</strong></div><div><span>Mayor señal</span><strong>{summary.focus.unfavorablePct}%</strong></div></div>
      <h4>Lectura ejecutiva</h4><p>En este escenario de datos ficticios, <strong>{summary.focus.name}</strong> concentra la mayor proporción de resultados desfavorables ({summary.focus.unfavorablePct}%). La siguiente acción sería contrastar esta señal con el contexto de trabajo y priorizar medidas organizacionales.</p>
      <h4>Resumen por dimensión</h4>
      <table><thead><tr><th>Dimensión</th><th>Favorables</th><th>Intermedios</th><th>Desfavorables</th></tr></thead><tbody>{summary.dimensions.map((row) => <tr key={row.name}><td>{row.name}</td><td>{row.favorablePct}%</td><td>{row.intermediatePct}%</td><td>{row.unfavorablePct}%</td></tr>)}</tbody></table>
      <div className="aurora-demo__paper-note">Los valores, cortes visuales e interpretaciones de esta página fueron simulados exclusivamente para demostrar la interfaz. No constituyen baremación oficial, diagnóstico ni expediente presentable. Los informes reales se generan por instrumento a partir de respuestas válidas y revisión profesional.</div>
      <div className="aurora-demo__paper-signatures"><span>Responsable SST ____________________</span><span>Psicología ocupacional ____________________</span></div>
    </article>
  </section>;
}

export default function PublicDemoPage() {
  const [tab, setTab] = useState('dashboard');
  const [version, setVersion] = useState('MEDIUM');
  const [area, setArea] = useState('Todas');
  const [sex, setSex] = useState('Todos');
  const summary = useMemo(() => summarizeSynthetic(RESPONSES[version], { area, sex }), [version, area, sex]);

  return <main className="aurora-demo">
    <header className="aurora-demo__header"><Link to="/" aria-label="Volver a la portada"><BrandLogo /></Link><div><ThemeToggle/><Link to="/">Portada</Link><Link to="/signup" className="aurora-demo__header-action">Crear cuenta <ArrowRight size={15}/></Link></div></header>
    <div className="aurora-demo__container">
      <section className="aurora-demo__hero"><div><span className="aurora-demo__eyebrow">RECORRIDO INTERACTIVO · SIN REGISTRO</span><h1>Explora Aurora con datos sintéticos.</h1><p>Un escenario ficticio de 250 trabajadores para conocer el tablero, las preguntas y la presentación del informe. Aquí no se consultan datos de clientes ni se guardan respuestas.</p></div><div className="aurora-demo__hero-mark" aria-hidden="true"><BarChart3 size={54}/><span>250</span></div></section>
      <div className="aurora-demo__toolbar"><div className="aurora-demo__tabs" role="tablist" aria-label="Secciones del demo">
        <button type="button" role="tab" aria-selected={tab === 'dashboard'} onClick={() => setTab('dashboard')}><BarChart3 size={16}/> Tablero</button>
        <button type="button" role="tab" aria-selected={tab === 'questions'} onClick={() => setTab('questions')}><SlidersHorizontal size={16}/> Preguntas</button>
        <button type="button" role="tab" aria-selected={tab === 'report'} onClick={() => setTab('report')}><FileText size={16}/> Informe</button>
      </div><label className="aurora-demo__version">Instrumento<select value={version} onChange={(event) => setVersion(event.target.value)}><option value="SHORT">CENSOPAS-COPSOQ · corta</option><option value="MEDIUM">CENSOPAS-COPSOQ · media</option></select></label></div>
      {tab === 'dashboard' && <DemoDashboard summary={summary} area={area} setArea={setArea} sex={sex} setSex={setSex}/>}
      {tab === 'questions' && <DemoQuestionnaire/>}
      {tab === 'report' && <DemoReport summary={summary} version={version} area={area} sex={sex}/>}
      <footer className="aurora-demo__footer"><span><ShieldCheck size={16}/> Demo público aislado · datos exclusivamente sintéticos</span><Link to="/signup">Aplicar un instrumento real <ArrowRight size={16}/></Link></footer>
    </div>
  </main>;
}
