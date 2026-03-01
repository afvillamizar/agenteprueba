import { useState, useEffect } from "react";

const WEBHOOK_DENUNCIA = "/webhook/denuncia";
const WEBHOOK_HISTORIAL = "/webhook/historial";
const WEBHOOK_DETALLE = "/webhook/denuncia-detalle";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Source+Sans+3:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #f0f2f5; color: #1a2332; font-family: 'Source Sans 3', sans-serif; min-height: 100vh; }
  .app { min-height: 100vh; background: #f0f2f5; }

  .header { background: #1a3a6b; padding: 0 48px; display: flex; align-items: center; position: relative; }
  .header::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #c8a951, #e8c96d, #c8a951); }
  .header-banda { background: #c8a951; width: 8px; height: 80px; margin-right: 24px; flex-shrink: 0; }
  .header-escudo { width: 52px; height: 52px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 26px; margin-right: 18px; flex-shrink: 0; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
  .header-texto { padding: 20px 0; flex: 1; }
  .header-texto h1 { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 600; color: white; }
  .header-texto p { font-size: 12px; color: rgba(255,255,255,0.6); margin-top: 3px; letter-spacing: 0.8px; text-transform: uppercase; }
  .header-directiva { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: #e8c96d; font-size: 11px; padding: 6px 14px; border-radius: 4px; font-weight: 500; white-space: nowrap; }

  .nav { background: #163060; padding: 0 48px; display: flex; align-items: center; gap: 4px; }
  .nav-item { padding: 12px 18px; font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.55); cursor: pointer; border-bottom: 3px solid transparent; transition: all 0.2s; }
  .nav-item:hover { color: rgba(255,255,255,0.85); }
  .nav-item.active { color: white; border-bottom-color: #c8a951; }

  .main { max-width: 960px; margin: 0 auto; padding: 40px 24px; }

  .page-title { margin-bottom: 28px; }
  .page-title h2 { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 600; color: #1a2332; margin-bottom: 8px; }
  .page-title p { font-size: 15px; color: #5a6a7e; line-height: 1.6; max-width: 580px; }

  .info-banner { background: #e8f0fb; border: 1px solid #c5d8f5; border-left: 4px solid #1a3a6b; border-radius: 6px; padding: 14px 18px; margin-bottom: 24px; display: flex; gap: 12px; align-items: flex-start; font-size: 13px; color: #2a4a7b; line-height: 1.6; }

  .form-card { background: white; border: 1px solid #dde3ec; border-radius: 10px; overflow: hidden; margin-bottom: 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
  .form-card-header { background: #f7f9fc; border-bottom: 1px solid #dde3ec; padding: 16px 24px; display: flex; align-items: center; gap: 10px; }
  .form-card-icon { width: 28px; height: 28px; background: #1a3a6b; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 14px; }
  .form-card-header h3 { font-size: 14px; font-weight: 600; color: #1a2332; }
  .form-card-body { padding: 24px; }
  .form-label { display: block; font-size: 13px; font-weight: 600; color: #3a4a5e; margin-bottom: 8px; }
  .form-label span { color: #c0392b; }
  .form-textarea { width: 100%; background: #fafbfd; border: 1px solid #cdd5e0; border-radius: 6px; padding: 14px 16px; color: #1a2332; font-family: 'Source Sans 3', sans-serif; font-size: 14px; line-height: 1.6; resize: vertical; min-height: 160px; transition: border-color 0.2s, box-shadow 0.2s; outline: none; }
  .form-textarea:focus { border-color: #1a3a6b; box-shadow: 0 0 0 3px rgba(26,58,107,0.1); background: white; }
  .form-textarea::placeholder { color: #a0aab8; }

  .hint-box { background: #fffbf0; border: 1px solid #f0e0a0; border-radius: 6px; padding: 12px 16px; margin-top: 12px; }
  .hint-title { font-size: 12px; font-weight: 600; color: #8a6a00; margin-bottom: 8px; letter-spacing: 0.5px; text-transform: uppercase; }
  .hint-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .hint-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #6a5000; }

  .upload-area { border: 2px dashed #cdd5e0; border-radius: 8px; padding: 28px; text-align: center; cursor: pointer; transition: all 0.2s; position: relative; background: #fafbfd; }
  .upload-area:hover, .upload-area.drag-over { border-color: #1a3a6b; background: #f0f4fb; }
  .upload-area input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%; }
  .upload-icon { font-size: 36px; margin-bottom: 10px; }
  .upload-text { font-size: 14px; color: #3a4a5e; font-weight: 500; margin-bottom: 6px; }
  .upload-hint { font-size: 12px; color: #8a9ab0; }

  .files-list { margin-top: 14px; display: flex; flex-direction: column; gap: 8px; }
  .file-item { display: flex; align-items: center; gap: 12px; background: #f7f9fc; border: 1px solid #dde3ec; border-radius: 6px; padding: 10px 14px; }
  .file-icon { font-size: 20px; flex-shrink: 0; }
  .file-info { flex: 1; min-width: 0; }
  .file-name { font-size: 13px; color: #1a2332; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .file-meta { font-size: 11px; color: #8a9ab0; margin-top: 2px; }
  .file-remove { background: none; border: none; color: #a0aab8; cursor: pointer; font-size: 14px; padding: 4px 8px; border-radius: 4px; transition: all 0.2s; }
  .file-remove:hover { color: #c0392b; background: #fdf0f0; }

  .form-actions { display: flex; gap: 12px; align-items: center; }
  .btn-primary { background: #1a3a6b; color: white; border: none; border-radius: 6px; padding: 14px 32px; font-family: 'Source Sans 3', sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .btn-primary:hover:not(:disabled) { background: #0f2850; box-shadow: 0 4px 12px rgba(26,58,107,0.3); }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
  .btn-secondary { background: white; color: #5a6a7e; border: 1px solid #cdd5e0; border-radius: 6px; padding: 14px 20px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; cursor: pointer; transition: all 0.2s; }
  .btn-secondary:hover { background: #f7f9fc; }
  .btn-outline { background: white; color: #1a3a6b; border: 2px solid #1a3a6b; border-radius: 6px; padding: 11px 24px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
  .btn-outline:hover { background: #1a3a6b; color: white; }

  .loading-card { background: white; border: 1px solid #dde3ec; border-radius: 10px; padding: 60px 40px; text-align: center; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
  .loading-spinner { width: 52px; height: 52px; border: 4px solid #e8edf5; border-top-color: #1a3a6b; border-radius: 50%; animation: spin 0.9s linear infinite; margin: 0 auto 24px; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-title { font-family: 'Playfair Display', serif; font-size: 24px; color: #1a2332; margin-bottom: 8px; }
  .loading-sub { font-size: 14px; color: #8a9ab0; margin-bottom: 32px; }
  .loading-steps { display: flex; flex-direction: column; gap: 10px; max-width: 340px; margin: 0 auto; text-align: left; }
  .loading-step { display: flex; align-items: center; gap: 12px; font-size: 13px; color: #a0aab8; padding: 8px 12px; border-radius: 6px; transition: all 0.3s; }
  .loading-step.active { color: #1a3a6b; background: #eef3fb; font-weight: 500; }
  .loading-step.done { color: #27ae60; }

  .resultado { animation: fadeUp 0.4s ease; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

  .summary-card { background: white; border: 1px solid #dde3ec; border-radius: 10px; overflow: hidden; margin-bottom: 20px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
  .summary-header { padding: 24px 28px; display: flex; align-items: center; gap: 20px; border-bottom: 1px solid #dde3ec; }
  .summary-header.valido { background: #f0faf5; }
  .summary-header.invalido { background: #fdf5f5; }
  .score-circle { width: 80px; height: 80px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; flex-shrink: 0; border: 3px solid; background: white; }
  .score-circle.valido { border-color: #27ae60; }
  .score-circle.invalido { border-color: #e74c3c; }
  .score-num { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 600; line-height: 1; }
  .score-circle.valido .score-num { color: #27ae60; }
  .score-circle.invalido .score-num { color: #e74c3c; }
  .score-pts { font-size: 10px; color: #8a9ab0; text-transform: uppercase; letter-spacing: 0.5px; }
  .res-badge { display: inline-flex; align-items: center; gap: 6px; padding: 5px 14px; border-radius: 20px; font-size: 13px; font-weight: 600; margin-bottom: 10px; }
  .res-badge.valido { background: #d5f5e3; color: #1e8449; }
  .res-badge.invalido { background: #fde8e8; color: #c0392b; }
  .res-resumen { font-size: 14px; color: #5a6a7e; line-height: 1.6; }
  .summary-stats { padding: 16px 28px; display: flex; gap: 24px; flex-wrap: wrap; background: #fafbfd; }
  .stat { display: flex; flex-direction: column; gap: 3px; }
  .stat-label { font-size: 11px; color: #8a9ab0; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
  .stat-value { font-size: 14px; color: #1a2332; font-weight: 500; }

  .alertas { display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
  .alerta { display: flex; align-items: flex-start; gap: 10px; padding: 12px 16px; border-radius: 8px; font-size: 13px; flex: 1; min-width: 200px; line-height: 1.5; }
  .alerta.warning { background: #fffbf0; border: 1px solid #f0c060; color: #7a5a00; }
  .alerta.info { background: #f0f6ff; border: 1px solid #b0ccf0; color: #1a4a8a; }

  .section-title { font-family: 'Playfair Display', serif; font-size: 20px; color: #1a2332; margin-bottom: 16px; padding-bottom: 10px; border-bottom: 2px solid #c8a951; display: inline-block; }

  .req-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
  .req-card { background: white; border: 1px solid #dde3ec; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
  .req-card-header { padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f0f3f8; }
  .req-card.cumple .req-card-header { background: #f0faf5; }
  .req-card.no-cumple .req-card-header { background: #fdf5f5; }
  .req-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #5a6a7e; }
  .req-badge { font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 12px; }
  .req-card.cumple .req-badge { background: #d5f5e3; color: #1e8449; }
  .req-card.no-cumple .req-badge { background: #fde8e8; color: #c0392b; }
  .req-card-body { padding: 14px 16px; }
  .req-detalle { font-size: 13px; color: #3a4a5e; line-height: 1.6; margin-bottom: 12px; }
  .fuente-box { background: #f7f9fc; border: 1px solid #e8edf5; border-radius: 6px; padding: 10px 12px; }
  .fuente-tag { display: inline-flex; align-items: center; gap: 4px; background: #1a3a6b; color: white; font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 10px; margin-bottom: 6px; }
  .cita-text { font-size: 12px; color: #5a6a7e; font-style: italic; border-left: 3px solid #c8a951; padding-left: 10px; line-height: 1.5; }

  .rec-card { background: white; border: 1px solid #dde3ec; border-radius: 10px; overflow: hidden; margin-bottom: 24px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
  .rec-header { background: #f7f9fc; border-bottom: 1px solid #dde3ec; padding: 14px 20px; font-size: 14px; font-weight: 600; color: #1a2332; }
  .rec-body { padding: 8px 0; }
  .rec-item { display: flex; gap: 14px; padding: 12px 20px; border-bottom: 1px solid #f0f3f8; align-items: flex-start; }
  .rec-item:last-child { border-bottom: none; }
  .rec-num { width: 24px; height: 24px; border-radius: 50%; background: #1a3a6b; color: white; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
  .rec-texto { font-size: 14px; color: #3a4a5e; line-height: 1.6; }

  .archivos-card { background: white; border: 1px solid #dde3ec; border-radius: 10px; overflow: hidden; margin-bottom: 24px; box-shadow: 0 1px 4px rgba(0,0,0,0.05); }
  .archivos-header { background: #f7f9fc; border-bottom: 1px solid #dde3ec; padding: 14px 20px; font-size: 14px; font-weight: 600; color: #1a2332; }
  .archivo-item { padding: 14px 20px; border-bottom: 1px solid #f0f3f8; }
  .archivo-item:last-child { border-bottom: none; }
  .archivo-nombre { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: #1a2332; margin-bottom: 6px; }
  .archivo-tipo { font-size: 10px; background: #e8edf5; color: #5a6a7e; padding: 2px 8px; border-radius: 10px; font-weight: 600; text-transform: uppercase; }
  .archivo-texto { font-size: 12px; color: #8a9ab0; line-height: 1.5; max-height: 60px; overflow: hidden; position: relative; }
  .archivo-texto::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 20px; background: linear-gradient(transparent, white); }

  /* HISTORIAL */
  .historial { animation: fadeUp 0.3s ease; }
  .historial-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
  .historial-count { font-size: 13px; color: #8a9ab0; }
  .historial-loading { text-align: center; padding: 60px; color: #8a9ab0; }
  .historial-vacio { background: white; border: 1px solid #dde3ec; border-radius: 10px; padding: 60px; text-align: center; color: #8a9ab0; }
  .historial-grid { display: flex; flex-direction: column; gap: 12px; }
  .historial-item { background: white; border: 1px solid #dde3ec; border-radius: 10px; padding: 20px 24px; cursor: pointer; transition: all 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.04); display: flex; align-items: center; gap: 16px; }
  .historial-item:hover { border-color: #1a3a6b; box-shadow: 0 4px 12px rgba(26,58,107,0.1); transform: translateY(-1px); }
  .historial-score { width: 56px; height: 56px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; flex-shrink: 0; border: 2px solid; background: white; }
  .historial-score.valido { border-color: #27ae60; }
  .historial-score.invalido { border-color: #e74c3c; }
  .historial-score-num { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 600; line-height: 1; }
  .historial-score.valido .historial-score-num { color: #27ae60; }
  .historial-score.invalido .historial-score-num { color: #e74c3c; }
  .historial-info { flex: 1; min-width: 0; }
  .historial-texto { font-size: 14px; color: #1a2332; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 6px; }
  .historial-meta { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  .historial-badge { font-size: 11px; font-weight: 600; padding: 2px 10px; border-radius: 10px; }
  .historial-badge.valido { background: #d5f5e3; color: #1e8449; }
  .historial-badge.invalido { background: #fde8e8; color: #c0392b; }
  .historial-fecha { font-size: 12px; color: #a0aab8; }
  .historial-arrow { color: #c0c8d8; font-size: 18px; flex-shrink: 0; }

  /* DETALLE */
  .detalle-back { display: flex; align-items: center; gap: 8px; color: #1a3a6b; font-size: 14px; font-weight: 500; cursor: pointer; margin-bottom: 24px; width: fit-content; }
  .detalle-back:hover { text-decoration: underline; }
  .detalle-loading { text-align: center; padding: 60px; color: #8a9ab0; }

  .error-card { background: white; border: 1px solid #f0c0c0; border-left: 4px solid #e74c3c; border-radius: 10px; padding: 40px; text-align: center; }
  .footer { background: #1a3a6b; color: rgba(255,255,255,0.45); text-align: center; padding: 16px; font-size: 12px; margin-top: 48px; }

  @media (max-width: 640px) {
    .req-grid { grid-template-columns: 1fr; }
    .header { padding: 0 20px; }
    .nav { padding: 0 20px; }
    .main { padding: 24px 16px; }
    .header-directiva { display: none; }
    .hint-grid { grid-template-columns: 1fr; }
  }
`;

const TIPO_ICONS = { audio: "🎵", video: "🎬", pdf: "📄", imagen: "🖼️", otro: "📎" };
const LOADING_STEPS = [
  { icon: "📝", text: "Registrando denuncia en el sistema..." },
  { icon: "📂", text: "Procesando archivos adjuntos..." },
  { icon: "🔍", text: "Extrayendo texto de documentos..." },
  { icon: "🤖", text: "Analizando con inteligencia artificial..." },
  { icon: "⚖️", text: "Validando requisitos normativos..." },
];
const REQUISITOS_LABELS = {
  entidad_y_lugar: "Entidad y Lugar",
  descripcion_precisa: "Descripción Precisa",
  fecha_probable: "Fecha Probable",
  funcionarios_involucrados: "Funcionarios Involucrados",
};
const REQ_KEYS = {
  entidad_y_lugar: { cumple: "requisito_entidad", detalle: "detalle_entidad", fuente: "fuente_entidad", cita: "cita_entidad" },
  descripcion_precisa: { cumple: "requisito_descripcion", detalle: "detalle_descripcion", fuente: "fuente_descripcion", cita: "cita_descripcion" },
  fecha_probable: { cumple: "requisito_fecha", detalle: "detalle_fecha", fuente: "fuente_fecha", cita: "cita_fecha" },
  funcionarios_involucrados: { cumple: "requisito_funcionarios", detalle: "detalle_funcionarios", fuente: "fuente_funcionarios", cita: "cita_funcionarios" },
};

function getTipo(nombre) {
  const ext = nombre.split('.').pop().toLowerCase();
  if (['mp3','wav','m4a','ogg','flac'].includes(ext)) return 'audio';
  if (['mp4','avi','mov','mkv','webm'].includes(ext)) return 'video';
  if (ext === 'pdf') return 'pdf';
  if (['jpg','jpeg','png','gif','webp','bmp'].includes(ext)) return 'imagen';
  return 'otro';
}

function formatBytes(b) {
  if (b < 1024) return b + ' B';
  if (b < 1048576) return (b/1024).toFixed(1) + ' KB';
  return (b/1048576).toFixed(1) + ' MB';
}

function formatFecha(f) {
  if (!f) return '';
  return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function parseJSON(val) {
  if (!val) return [];
  try { return typeof val === 'string' ? JSON.parse(val) : val; }
  catch { return [val]; }
}

function isTruthy(val) { return val === true || val === "true" || val === 1 || val === "1"; }

// ===================== COMPONENTE RESULTADO =====================
function Resultado({ resultado, onNueva }) {
  const esValido = isTruthy(resultado.es_valido);
  const puntaje = parseInt(resultado.puntaje) || 0;
  const recs = parseJSON(resultado.recomendaciones);
  const reqs = parseJSON(resultado.requisitos) || {};
  const cumplidos = Object.values(reqs).filter(r => isTruthy(r?.cumple)).length;

  const getReq = (key) => {
    if (reqs[key]) return reqs[key];
    const k = REQ_KEYS[key];
    return {
      cumple: resultado[k.cumple],
      detalle: resultado[k.detalle],
      fuente: resultado[k.fuente],
      cita: resultado[k.cita],
    };
  };

  const archivos = resultado.archivos_lista || [];

  return (
    <div className="resultado">
      <div className="summary-card">
        <div className={`summary-header ${esValido ? 'valido' : 'invalido'}`}>
          <div className={`score-circle ${esValido ? 'valido' : 'invalido'}`}>
            <span className="score-num">{puntaje}</span>
            <span className="score-pts">pts</span>
          </div>
          <div>
            <div className={`res-badge ${esValido ? 'valido' : 'invalido'}`}>
              {esValido ? '✓ Denuncia Admisible' : '✗ Denuncia No Admisible'}
            </div>
            <p className="res-resumen">{resultado.resumen}</p>
          </div>
        </div>
        <div className="summary-stats">
          <div className="stat"><span className="stat-label">Requisitos</span><span className="stat-value">{cumplidos} de 4</span></div>
          <div className="stat"><span className="stat-label">Puntaje</span><span className="stat-value">{puntaje}/100</span></div>
          <div className="stat"><span className="stat-label">Competencia</span><span className="stat-value">{isTruthy(resultado.competencia_contraloria) ? '✅ Sí' : '❌ No'}</span></div>
          <div className="stat"><span className="stat-label">Maliciosa</span><span className="stat-value">{isTruthy(resultado.es_maliciosa) ? '⚠️ Posible' : '✅ No'}</span></div>
        </div>
      </div>

      {isTruthy(resultado.es_maliciosa) && <div className="alertas"><div className="alerta warning">⚠️ Podría calificarse como denuncia <strong>maliciosa</strong> (numeral 6.9). Sancionable con multa de hasta 5 UIT.</div></div>}
      {!isTruthy(resultado.competencia_contraloria) && <div className="alertas"><div className="alerta info">ℹ️ Los hechos podrían <strong>no ser competencia</strong> de la Contraloría y ser derivados a otra entidad.</div></div>}

      <div style={{marginBottom:16}}><div className="section-title">Evaluación de Requisitos</div></div>
      <div className="req-grid">
        {Object.entries(REQUISITOS_LABELS).map(([key, label]) => {
          const req = getReq(key);
          const cumple = isTruthy(req?.cumple);
          return (
            <div key={key} className={`req-card ${cumple ? 'cumple' : 'no-cumple'}`}>
              <div className="req-card-header">
                <span className="req-label">{label}</span>
                <span className="req-badge">{cumple ? '✓ Cumple' : '✗ No cumple'}</span>
              </div>
              <div className="req-card-body">
                <p className="req-detalle">{req?.detalle || '—'}</p>
                {(req?.fuente || req?.cita) && (
                  <div className="fuente-box">
                    {req.fuente && <div className="fuente-tag">📌 {req.fuente}</div>}
                    {req.cita && <div className="cita-text">"{req.cita}"</div>}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {archivos.length > 0 && (
        <div style={{marginBottom:16}}><div className="section-title">Archivos Procesados</div></div>
      )}
      {archivos.length > 0 && (
        <div className="archivos-card">
          <div className="archivos-header">📎 Archivos analizados ({archivos.length})</div>
          {archivos.map((a, i) => (
            <div key={i} className="archivo-item">
              <div className="archivo-nombre">
                <span>{TIPO_ICONS[a.tipo] || '📎'}</span>
                {a.nombre_original}
                <span className="archivo-tipo">{a.tipo}</span>
              </div>
              <div className="archivo-texto">{a.texto_extraido}</div>
            </div>
          ))}
        </div>
      )}

      {recs.length > 0 && (
        <div className="rec-card">
          <div className="rec-header">💡 Recomendaciones para mejorar su denuncia</div>
          <div className="rec-body">
            {recs.map((r, i) => (
              <div key={i} className="rec-item">
                <div className="rec-num">{i+1}</div>
                <div className="rec-texto">{r}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {onNueva && <button className="btn-outline" onClick={onNueva}>← Presentar nueva denuncia</button>}
    </div>
  );
}

// ===================== COMPONENTE HISTORIAL =====================
function Historial({ onVerDetalle }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(WEBHOOK_HISTORIAL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
      .then(r => r.json())
      .then(data => { setItems(Array.isArray(data) ? data : [data]); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="historial">
      <div className="historial-header">
        <div className="page-title">
          <h2>Historial de Denuncias</h2>
          <p>Consulte las denuncias evaluadas anteriormente y sus resultados.</p>
        </div>
      </div>

      {loading && <div className="historial-loading"><div style={{fontSize:32,marginBottom:12}}>⏳</div>Cargando historial...</div>}

      {!loading && items.length === 0 && (
        <div className="historial-vacio">
          <div style={{fontSize:48,marginBottom:16}}>📋</div>
          <div style={{fontSize:18,fontFamily:'Playfair Display,serif',marginBottom:8,color:'#3a4a5e'}}>No hay denuncias registradas</div>
          <p style={{fontSize:14}}>Las denuncias evaluadas aparecerán aquí.</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <>
          <div className="historial-count">{items.length} denuncia{items.length !== 1 ? 's' : ''} evaluada{items.length !== 1 ? 's' : ''}</div>
          <br />
          <div className="historial-grid">
            {items.map((item, i) => {
              const esValido = isTruthy(item.es_valido);
              return (
                <div key={i} className="historial-item" onClick={() => onVerDetalle(item.id)}>
                  <div className={`historial-score ${esValido ? 'valido' : 'invalido'}`}>
                    <span className="historial-score-num">{item.puntaje || 0}</span>
                    <span style={{fontSize:9,color:'#8a9ab0',textTransform:'uppercase'}}>pts</span>
                  </div>
                  <div className="historial-info">
                    <div className="historial-texto">{item.texto_libre || 'Sin texto'}</div>
                    <div className="historial-meta">
                      <span className={`historial-badge ${esValido ? 'valido' : 'invalido'}`}>
                        {esValido ? '✓ Admisible' : '✗ No admisible'}
                      </span>
                      <span className="historial-fecha">🕐 {formatFecha(item.fecha_creacion)}</span>
                    </div>
                  </div>
                  <span className="historial-arrow">›</span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ===================== COMPONENTE DETALLE =====================
function Detalle({ id, onVolver }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(WEBHOOK_DETALLE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    })
      .then(r => r.json())
      .then(raw => {
        // Parsear archivos del campo archivos (formato: nombre|tipo|texto;;;nombre|tipo|texto)
        const archivos_lista = raw.archivos
          ? raw.archivos.split(';;;').map(a => {
              const parts = a.split('|');
              return { nombre_original: parts[0], tipo: parts[1], texto_extraido: parts.slice(2).join('|') };
            })
          : [];
        setData({ ...raw, archivos_lista });
        setLoading(false);
      })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [id]);

  return (
    <div>
      <div className="detalle-back" onClick={onVolver}>← Volver al historial</div>
      {loading && <div className="detalle-loading"><div style={{fontSize:32,marginBottom:12}}>⏳</div>Cargando detalle...</div>}
      {error && <div className="error-card"><p style={{color:'#c0392b'}}>{error}</p></div>}
      {data && !loading && <Resultado resultado={data} />}
    </div>
  );
}

// ===================== APP PRINCIPAL =====================
export default function App() {
  const [pagina, setPagina] = useState("form"); // form | historial | detalle
  const [texto, setTexto] = useState("");
  const [archivos, setArchivos] = useState([]);
  const [estado, setEstado] = useState("form"); // form | loading | resultado | error
  const [resultado, setResultado] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [detalleId, setDetalleId] = useState(null);

  const handleArchivos = (files) => {
    setArchivos(prev => [...prev, ...Array.from(files).map(f => ({ file: f, tipo: getTipo(f.name) }))]);
  };

  const reset = () => { setEstado("form"); setTexto(""); setArchivos([]); setResultado(null); setErrorMsg(""); };

  const handleSubmit = async () => {
    if (!texto.trim() && archivos.length === 0) return;
    setEstado("loading"); setLoadingStep(0);
    const iv = setInterval(() => setLoadingStep(p => p < LOADING_STEPS.length - 1 ? p + 1 : p), 3000);
    try {
      const fd = new FormData();
      fd.append("texto_libre", texto);
      archivos.forEach((a, i) => fd.append(`archivo_${i+1}`, a.file, a.file.name));
      const res = await fetch(WEBHOOK_DENUNCIA, { method: "POST", body: fd });
      clearInterval(iv);
      if (!res.ok) throw new Error(`Error del servidor: ${res.status}`);
      setResultado(await res.json());
      setEstado("resultado");
    } catch (e) {
      clearInterval(iv);
      setErrorMsg(e.message);
      setEstado("error");
    }
  };

  const verDetalle = (id) => { setDetalleId(id); setPagina("detalle"); };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <header className="header">
          <div className="header-banda" />
          <div className="header-escudo">⚖️</div>
          <div className="header-texto">
            <h1>Sistema de Gestión de Denuncias — SINAD</h1>
            <p>Contraloría General de la República del Perú</p>
          </div>
          <span className="header-directiva">Directiva N° 020-2022-CG/GCSD</span>
        </header>

        <nav className="nav">
          <div className={`nav-item ${pagina === 'form' ? 'active' : ''}`} onClick={() => { setPagina('form'); reset(); }}>
            📝 Nueva Denuncia
          </div>
          <div className={`nav-item ${pagina === 'historial' || pagina === 'detalle' ? 'active' : ''}`} onClick={() => setPagina('historial')}>
            📋 Historial
          </div>
        </nav>

        <main className="main">

          {/* ===== PAGINA: FORMULARIO ===== */}
          {pagina === "form" && <>
            {estado === "form" && <>
              <div className="page-title">
                <h2>Presentar Denuncia</h2>
                <p>Complete el formulario con los hechos irregulares. Puede adjuntar documentos, audios o imágenes como evidencia.</p>
              </div>
              <div className="info-banner">
                <span>ℹ️</span>
                <span>Para que su denuncia sea admitida debe incluir: <strong>entidad y lugar</strong>, <strong>descripción precisa</strong>, <strong>fecha aproximada</strong> y los <strong>funcionarios involucrados</strong> (si los conoce).</span>
              </div>
              <div className="form-card">
                <div className="form-card-header">
                  <div className="form-card-icon">📝</div>
                  <h3>Descripción de los Hechos</h3>
                </div>
                <div className="form-card-body">
                  <label className="form-label">Relato de los hechos irregulares<span>*</span></label>
                  <textarea className="form-textarea" value={texto} onChange={e => setTexto(e.target.value)}
                    placeholder="Describa: la entidad pública, el lugar, las irregularidades, la fecha aproximada y los funcionarios involucrados..." />
                  <div className="hint-box">
                    <div className="hint-title">✅ Requisitos obligatorios (Numeral 6.3.3)</div>
                    <div className="hint-grid">
                      <div className="hint-item">🏛️ Nombre de la entidad y lugar</div>
                      <div className="hint-item">📅 Fecha probable de los hechos</div>
                      <div className="hint-item">⚠️ Descripción precisa de irregularidades</div>
                      <div className="hint-item">👤 Funcionarios involucrados</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-card">
                <div className="form-card-header">
                  <div className="form-card-icon">📎</div>
                  <h3>Archivos de Evidencia (Opcional)</h3>
                </div>
                <div className="form-card-body">
                  <div className={`upload-area ${dragOver ? 'drag-over' : ''}`}
                    onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={e => { e.preventDefault(); setDragOver(false); handleArchivos(e.dataTransfer.files); }}>
                    <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,.mp3,.wav,.m4a,.mp4,.avi,.mov,.mkv" onChange={e => handleArchivos(e.target.files)} />
                    <div className="upload-icon">📁</div>
                    <div className="upload-text">Arrastre archivos aquí o haga clic para seleccionar</div>
                    <div className="upload-hint">PDF, imágenes (JPG, PNG), audios (MP3, WAV) y videos (MP4, MOV)</div>
                  </div>
                  {archivos.length > 0 && (
                    <div className="files-list">
                      {archivos.map((a, i) => (
                        <div key={i} className="file-item">
                          <span className="file-icon">{TIPO_ICONS[a.tipo]}</span>
                          <div className="file-info">
                            <div className="file-name">{a.file.name}</div>
                            <div className="file-meta">{a.tipo.toUpperCase()} · {formatBytes(a.file.size)}</div>
                          </div>
                          <button className="file-remove" onClick={() => setArchivos(p => p.filter((_,j) => j !== i))}>✕</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="form-actions">
                <button className="btn-primary" onClick={handleSubmit} disabled={!texto.trim() && archivos.length === 0}>
                  Enviar para validación →
                </button>
                <button className="btn-secondary" onClick={reset}>Limpiar</button>
              </div>
            </>}

            {estado === "loading" && (
              <div className="loading-card">
                <div className="loading-spinner" />
                <div className="loading-title">Procesando su denuncia</div>
                <p className="loading-sub">Por favor espere, esto puede tardar unos momentos</p>
                <div className="loading-steps">
                  {LOADING_STEPS.map((s, i) => (
                    <div key={i} className={`loading-step ${i === loadingStep ? 'active' : i < loadingStep ? 'done' : ''}`}>
                      <span style={{fontSize:16}}>{i < loadingStep ? '✅' : s.icon}</span> {s.text}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {estado === "resultado" && resultado && (
              <Resultado resultado={resultado} onNueva={reset} />
            )}

            {estado === "error" && (
              <div className="error-card">
                <div style={{fontSize:40,marginBottom:16}}>⚠️</div>
                <div style={{fontSize:20,fontFamily:'Playfair Display,serif',marginBottom:8,color:'#c0392b'}}>Error al procesar</div>
                <p style={{fontSize:14,color:'#5a6a7e',marginBottom:24}}>{errorMsg}</p>
                <button className="btn-outline" onClick={reset}>← Volver al formulario</button>
              </div>
            )}
          </>}

          {/* ===== PAGINA: HISTORIAL ===== */}
          {pagina === "historial" && <Historial onVerDetalle={verDetalle} />}

          {/* ===== PAGINA: DETALLE ===== */}
          {pagina === "detalle" && <Detalle id={detalleId} onVolver={() => setPagina("historial")} />}

        </main>

        <footer className="footer">
          Sistema de Gestión de Denuncias SINAD · Contraloría General de la República del Perú · Directiva N° 020-2022-CG/GCSD
        </footer>
      </div>
    </>
  );
}
