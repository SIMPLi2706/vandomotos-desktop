// src/session.js
let currentUser = null;

export function setUser(user) {
    currentUser = user;
}

export function getUser() {
    return currentUser;
}

export function clearUser() {
    currentUser = null;
}

/**
 * Identifica o usuário Paulo para aplicação explícita de restrições operacionais.
 */
export function isPauloUser(user = currentUser) {
    if (!user) return false;
    const username = String(user.username || '').trim().toLowerCase();
    const nome = String(user.nome || '').trim().toLowerCase();
    return username === 'paulo' || nome === 'paulo' || nome.startsWith('paulo ');
}

/**
 * Verifica se o usuário possui acesso aos módulos e indicadores financeiros.
 */
export function canAccessFinanceiro(user = currentUser) {
    if (!user) return false;
    if (isPauloUser(user)) return false;
    return user.nivel === 'admin' || user.nivel === 'gerente';
}

/**
 * Verifica se o usuário possui permissão para registrar devoluções/baixas de contratos.
 * Liberado para operadores logados (incluindo atendentes e Paulo) para recebimento de veículos no pátio.
 */
export function canDevolverContrato(user = currentUser) {
    if (!user) return false;
    return ['admin', 'gerente', 'atendente'].includes(user.nivel);
}
