const validacoes = require('./funcoes');

test('Verificar se o aluno foi aprovado', function(){

  const alunoAprovado = validacoes.alunoAprovado(8);
  const  alunoReprovado = validacoes.alunoAprovado(5);

  expect(alunoAprovado).toBe(true);
  expect(alunoReprovado).toBe(false);
})


test('Verificar a lista de professores contem Joana', function(){

  const listaProfessores = validacoes.listaProfessores('Joana');

  expect(listaProfessores).toContain('Joana');
})

test('Verificar se o email é valido', function(){

  const emailValido = validacoes.validarEmail('teste@gmail.com');
  const emailInvalido = validacoes.validarEmail('teste.com');

  expect(emailValido).toBe(true);
  expect(emailInvalido).toBe(false);
})

test('Verificar a porcentagem de faltas', function(){

  const porcentagemFaltas = validacoes.calcularFaltas(20, 5);

  expect(porcentagemFaltas).toBe('25.00');
})

test('Verificar o usuario logado', function(){

  const usuarioValido = validacoes.verificarUsuarioLogado('admin');
  const usuarioInvalido = validacoes.verificarUsuarioLogado('kaique');

  expect(usuarioValido).toBe(true);
  expect(usuarioInvalido).toBe(false);
})