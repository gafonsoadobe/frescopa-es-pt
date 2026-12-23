/**
 * i18n — translations for UI labels that blocks generate in code (they are not authored
 * content, so authors cannot translate them in the documents).
 *
 * Usage: `t('Sign in')`, or with placeholders `t('Question {0} of {1}', step, total)`.
 * The English text is the key and the fallback: any page whose <html lang> has no
 * dictionary (en, es, fr, jp…) keeps the English label. scripts.js sets <html lang> in
 * loadEager, before any block decorates.
 */

const DICTIONARIES = {
  'pt-BR': {
    // header / footer
    'Home - Frescopa': 'Início - Frescopa',
    'My Account': 'Minha conta',
    Logout: 'Sair',
    Cart: 'Carrinho',
    Search: 'Buscar',
    'Sign in': 'Entrar',
    Email: 'E-mail',
    'Email *': 'E-mail *',
    Password: 'Senha',
    'Password *': 'Senha *',
    'Click to show password': 'Clique para mostrar a senha',
    'Forgot password?': 'Esqueceu a senha?',
    'Open navigation': 'Abrir navegação',
    'Close navigation': 'Fechar navegação',
    Main: 'Principal',
    // product grids
    'Price: High to Low': 'Preço: maior para menor',
    'Price: Low to High': 'Preço: menor para maior',
    'Product Name': 'Nome do produto',
    Relevance: 'Relevância',
    'Sort By': 'Ordenar por',
    'Sort By: {0}': 'Ordenar por: {0}',
    Close: 'Fechar',
    Filters: 'Filtros',
    '({0} Products)': '({0} produtos)',
    '{0} products': '{0} produtos',
    '{0} Items': '{0} itens',
    'Show:': 'Exibir:',
    'Page:': 'Página:',
    'of {0}': 'de {0}',
    'Your search returned no results.': 'Sua busca não retornou resultados.',
    // quiz
    'Question {0} of {1}': 'Pergunta {0} de {1}',
    '{0} to {1}': '{0} a {1}',
    'Get Your Results': 'Ver meus resultados',
    'Your coffee profile:': 'Seu perfil de café:',
    'What does it mean?': 'O que isso significa?',
    'Sign in or create an account': 'Entre ou crie uma conta',
    'to get your full MyBarista coffee quiz results and add recommendations to your profile!':
      'para ver o resultado completo do quiz de café MyBarista e adicionar recomendações ao seu perfil!',
    'Forgot Password?': 'Esqueceu a senha?',
    'Don\'t have a Fr\u00e9scopa account yet? ': 'Ainda não tem uma conta Fréscopa? ',
    'Create one today': 'Crie a sua hoje',
    'Restart Quiz': 'Refazer o quiz',
    // form
    'Thank you for your submission.': 'Obrigado pelo seu envio.',
    'Some error occured while submitting the form': 'Ocorreu um erro ao enviar o formulário',
    Back: 'Voltar',
    Continue: 'Continuar',
    Submit: 'Enviar',
  },
};

/**
 * Translates a code-generated UI label into the page language.
 * @param {string} text the English label (dictionary key), `{0}`… mark placeholders
 * @param {...*} args values for the placeholders
 * @returns {string} the label in the page language, English when there is no translation
 */
export default function t(text, ...args) {
  const dict = DICTIONARIES[document.documentElement.lang] || {};
  const label = dict[text] ?? text;
  return label.replace(/\{(\d+)\}/g, (m, i) => (args[i] !== undefined ? args[i] : m));
}
