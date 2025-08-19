import React from 'react';

const CardCount = ({ title, count, icon, color = 'success', trend = null, subtitle = null, darkTheme = false }) => {
    // Función para formatear números grandes
    const formatNumber = (num) => {
        if (typeof num === 'string') return num; // Para casos como "4.2 días"
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num?.toString() || '0';
    };

    // Mapeo de colores para diferentes variantes
    const colorVariants = {
        success: { bg: 'bg-soft-success', text: 'text-success', icon: 'text-success' },
        primary: { bg: 'bg-soft-primary', text: 'text-primary', icon: 'text-primary' },
        info: { bg: 'bg-soft-info', text: 'text-info', icon: 'text-info' },
        warning: { bg: 'bg-soft-warning', text: 'text-warning', icon: 'text-warning' },
        danger: { bg: 'bg-soft-danger', text: 'text-danger', icon: 'text-danger' },
        secondary: { bg: 'bg-soft-secondary', text: 'text-secondary', icon: 'text-secondary' },
    };

    const currentColor = colorVariants[color] || colorVariants.success;

    return (
        <>
            <style>{`
                /* Estilos mejorados para CardCount */
                .card-count-wrapper {
                    height: 100%;
                }

                /* Efectos hover para las cards */
                .card-hover-effect {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    border-radius: 12px !important;
                    position: relative;
                    overflow: hidden;
                }

                .card-hover-effect:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1) !important;
                }

                /* Borde superior colorido */
                .card-top-border {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    border-radius: 12px 12px 0 0;
                    opacity: 0.8;
                }

                /* Mejoras para el avatar/icono */
                .avatar-title {
                    transition: all 0.3s ease;
                    border: 2px solid transparent;
                }

                .icon-hover:hover {
                    transform: scale(1.1);
                    border: 2px solid rgba(255, 255, 255, 0.3);
                }

                /* Animación para los números */
                .counter-number {
                    font-size: 2.2rem;
                    font-weight: 700;
                    line-height: 1.2;
                    animation: fadeInUp 0.6s ease-out;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                /* Mejoras para el título */
                .card-title-text {
                    font-size: 0.75rem;
                    letter-spacing: 0.5px;
                    font-weight: 600;
                    line-height: 1.4;
                }

                /* Indicador de estado */
                .status-indicator {
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.75rem;
                    opacity: 0.7;
                    animation: pulse 2s infinite;
                }

                @keyframes pulse {
                    0%, 100% {
                        opacity: 0.7;
                    }
                    50% {
                        opacity: 1;
                    }
                }

                /* Línea de progreso sutil */
                .progress-line {
                    height: 2px;
                    background-color: rgba(0, 0, 0, 0.05);
                    border-radius: 1px;
                    overflow: hidden;
                    position: relative;
                }

                .progress-fill {
                    height: 100%;
                    width: 60%;
                    border-radius: 1px;
                    opacity: 0.3;
                    animation: progressSlide 2s ease-in-out infinite;
                }

                @keyframes progressSlide {
                    0% {
                        width: 20%;
                    }
                    50% {
                        width: 80%;
                    }
                    100% {
                        width: 60%;
                    }
                }

                /* Colores personalizados mejorados */
                .bg-soft-primary {
                    background-color: rgba(13, 110, 253, 0.1) !important;
                }

                .bg-soft-success {
                    background-color: rgba(25, 135, 84, 0.1) !important;
                }

                .bg-soft-info {
                    background-color: rgba(13, 202, 240, 0.1) !important;
                }

                .bg-soft-warning {
                    background-color: rgba(255, 193, 7, 0.1) !important;
                }

                .bg-soft-danger {
                    background-color: rgba(220, 53, 69, 0.1) !important;
                }

                .bg-soft-secondary {
                    background-color: rgba(108, 117, 125, 0.1) !important;
                }

                /* Badges mejorados */
                .badge-soft-success {
                    background-color: rgba(25, 135, 84, 0.1);
                    color: #198754;
                    border: 1px solid rgba(25, 135, 84, 0.2);
                }

                .badge-soft-danger {
                    background-color: rgba(220, 53, 69, 0.1);
                    color: #dc3545;
                    border: 1px solid rgba(220, 53, 69, 0.2);
                }

                /* Gradientes para headers */
                .bg-gradient-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
                }

                .bg-gradient-info {
                    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%) !important;
                }

                /* Responsive adjustments */
                @media (max-width: 768px) {
                    .counter-number {
                        font-size: 1.8rem;
                    }
                    
                    .card-hover-effect:hover {
                        transform: translateY(-4px);
                    }
                    
                    .avatar-title {
                        font-size: 1.2rem !important;
                    }
                }

                @media (max-width: 576px) {
                    .counter-number {
                        font-size: 1.5rem;
                    }
                    
                    .card-title-text {
                        font-size: 0.7rem;
                    }
                }

                /* Estados de carga */
                .card-loading {
                    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                    background-size: 200% 100%;
                    animation: shimmer 1.5s infinite;
                }

                @keyframes shimmer {
                    0% {
                        background-position: -200% 0;
                    }
                    100% {
                        background-position: 200% 0;
                    }
                }

                /* Mejoras para accesibilidad */
                .card-hover-effect:focus {
                    outline: 2px solid #0d6efd;
                    outline-offset: 2px;
                }

                /* Estilos adicionales para el dashboard */
                .fs-18 {
                    font-size: 1.125rem;
                }

                .fs-14 {
                    font-size: 0.875rem;
                }

                .fs-13 {
                    font-size: 0.8125rem;
                }

                .fs-12 {
                    font-size: 0.75rem;
                }

                .fs-11 {
                    font-size: 0.6875rem;
                }

                .fs-10 {
                    font-size: 0.625rem;
                }

                .btn-ghost-light {
                    background-color: rgba(255, 255, 255, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    color: white;
                }

                .btn-ghost-light:hover {
                    background-color: rgba(255, 255, 255, 0.2);
                    color: white;
                }

                .avatar-xs {
                    width: 1.5rem;
                    height: 1.5rem;
                }

                .avatar-xs .avatar-title {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.75rem;
                }


                .card-dark-theme .card-title-text {
                    color: #595c5f !important;
                }

                .card-dark-theme .text-muted {
                    color: #595c5f !important;
                }

                .card-dark-theme .counter-number {
                    color: #ffffff !important;
                }

                .card-dark-theme .progress-line {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                }

                .card-dark-theme .status-indicator {
                    background-color: rgba(255, 255, 255, 0.1) !important;
                    color: #cbd5e0 !important;
                }

                /* Ajustes de colores para mejor contraste en tema oscuro */
                .card-dark-theme .text-primary {
                    color: #63b3ed !important;
                }

                .card-dark-theme .text-success {
                    color: #68d391 !important;
                }

                .card-dark-theme .text-info {
                    color: #76e4f7 !important;
                }

                .card-dark-theme .text-warning {
                    color: #fbb535 !important;
                }

                .card-dark-theme .text-danger {
                    color: #fc8181 !important;
                }

                .card-dark-theme .text-secondary {
                    color: #a0aec0 !important;
                }

                /* Ajustes para badges en tema oscuro */
                .card-dark-theme .badge-soft-success {
                    background-color: rgba(104, 211, 145, 0.2) !important;
                    color: #68d391 !important;
                    border-color: rgba(104, 211, 145, 0.3) !important;
                }

                .card-dark-theme .badge-soft-danger {
                    background-color: rgba(252, 129, 129, 0.2) !important;
                    color: #fc8181 !important;
                    border-color: rgba(252, 129, 129, 0.3) !important;
                }
            `}</style>
            
            <div className="card-count-wrapper">
                <div className={`card card-animate shadow-sm border-0 h-100 card-hover-effect ${darkTheme ? 'card-dark-theme' : ''}`}>
                    {/* Borde superior colorido */}
                    <div className={`card-top-border ${currentColor.bg}`}></div>
                    
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="avatar-sm flex-shrink-0">
                                <span className={`avatar-title ${currentColor.bg} rounded-3 fs-3 icon-hover`}>
                                    <i className={`align-middle ${icon} ${currentColor.icon}`} />
                                </span>
                            </div>
                            <div className="flex-grow-1 ms-3">
                                <p className="text-uppercase fw-semibold fs-12 text-muted mb-1 card-title-text">
                                    {title}
                                </p>
                                <div className="d-flex align-items-baseline">
                                    <h4 className={`mb-0 fw-bold ${currentColor.text} counter-number`}>
                                        <span className="counter-value">{formatNumber(count)}</span>
                                    </h4>
                                    {trend && (
                                        <span className={`ms-2 badge ${trend > 0 ? 'badge-soft-success' : 'badge-soft-danger'} fs-11`}>
                                            <i className={`${trend > 0 ? 'bx bx-trending-up' : 'bx bx-trending-down'} align-middle me-1`}></i>
                                            {Math.abs(trend)}%
                                        </span>
                                    )}
                                </div>
                                {subtitle && (
                                    <p className="text-muted fs-13 mb-0 mt-1">{subtitle}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CardCount;