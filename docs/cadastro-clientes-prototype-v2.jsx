import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, UserCheck, UserX, Building2, User, CalendarDays, Search, Plus, Pencil, Eye, Trash2, X, Menu, LayoutDashboard, ChevronDown, Phone, Mail, MapPin, Save, AlertCircle } from 'lucide-react';

// Dados mockados
const clientesMock = [
  { id: 1, tipoPessoa: 'F', nome: 'Maria Silva Santos', cpfCnpj: '123.456.789-00', cidade: 'São Paulo', uf: 'SP', celular: '(11) 99999-1111', email: 'maria.silva@email.com', ativo: true, dataNascimento: '1985-03-15', cep: '01310-100', logradouro: 'Avenida Paulista', numero: '1000', bairro: 'Bela Vista' },
  { id: 2, tipoPessoa: 'F', nome: 'João Pedro Oliveira', cpfCnpj: '234.567.890-11', cidade: 'São Paulo', uf: 'SP', celular: '(11) 98888-2222', email: 'joao.oliveira@email.com', ativo: true, dataNascimento: '1990-07-22', cep: '04543-011', logradouro: 'Rua Funchal', numero: '500', bairro: 'Vila Olímpia' },
  { id: 3, tipoPessoa: 'F', nome: 'Ana Carolina Ferreira', cpfCnpj: '345.678.901-22', cidade: 'Rio de Janeiro', uf: 'RJ', celular: '(21) 97777-3333', email: 'ana.ferreira@email.com', ativo: true, dataNascimento: '1988-11-30', cep: '22041-080', logradouro: 'Rua Barata Ribeiro', numero: '200', bairro: 'Copacabana' },
  { id: 4, tipoPessoa: 'F', nome: 'Carlos Eduardo Lima', cpfCnpj: '456.789.012-33', cidade: 'Belo Horizonte', uf: 'MG', celular: '(31) 96666-4444', email: 'carlos.lima@email.com', ativo: false, dataNascimento: '1975-01-10', cep: '30130-000', logradouro: 'Avenida Afonso Pena', numero: '1500', bairro: 'Centro' },
  { id: 5, tipoPessoa: 'J', nome: 'Tech Solutions Ltda', nomeFantasia: 'TechSol', cpfCnpj: '12.345.678/0001-90', cidade: 'São Paulo', uf: 'SP', celular: '(11) 94444-1111', email: 'contato@techsol.com.br', ativo: true, cep: '04538-132', logradouro: 'Rua Olimpíadas', numero: '100', bairro: 'Vila Olímpia' },
  { id: 6, tipoPessoa: 'J', nome: 'Comércio Digital SA', nomeFantasia: 'DigiCom', cpfCnpj: '23.456.789/0001-01', cidade: 'São Paulo', uf: 'SP', celular: '(11) 95555-2222', email: 'vendas@digicom.com.br', ativo: true, cep: '01310-200', logradouro: 'Avenida Paulista', numero: '2000', bairro: 'Bela Vista' },
  { id: 7, tipoPessoa: 'J', nome: 'Indústria ABC Ltda', nomeFantasia: 'ABC Ind', cpfCnpj: '34.567.890/0001-12', cidade: 'Campinas', uf: 'SP', celular: '(19) 96666-3333', email: 'industria@abc.com.br', ativo: true, cep: '13015-904', logradouro: 'Rua Barão de Jaguara', numero: '800', bairro: 'Centro' },
  { id: 8, tipoPessoa: 'F', nome: 'Juliana Costa Souza', cpfCnpj: '567.890.123-44', cidade: 'Curitiba', uf: 'PR', celular: '(41) 95555-5555', email: 'juliana.souza@email.com', ativo: true, dataNascimento: '1995-09-05', cep: '80010-000', logradouro: 'Rua XV de Novembro', numero: '300', bairro: 'Centro' },
  { id: 9, tipoPessoa: 'J', nome: 'Distribuidora Sul Ltda', nomeFantasia: 'DistSul', cpfCnpj: '56.789.012/0001-34', cidade: 'Porto Alegre', uf: 'RS', celular: '(51) 98888-5555', email: 'pedidos@distsul.com.br', ativo: false, cep: '90010-280', logradouro: 'Rua dos Andradas', numero: '500', bairro: 'Centro Histórico' },
  { id: 10, tipoPessoa: 'F', nome: 'Roberto Almeida', cpfCnpj: '678.901.234-55', cidade: 'São Paulo', uf: 'SP', celular: '(11) 91111-9999', email: 'roberto.almeida@email.com', ativo: false, dataNascimento: '1982-12-25', cep: '01310-100', logradouro: 'Avenida Paulista', numero: '500', bairro: 'Bela Vista' },
];

const cadastrosPorMes = [
  { mes: 'Jul', quantidade: 8 },
  { mes: 'Ago', quantidade: 12 },
  { mes: 'Set', quantidade: 15 },
  { mes: 'Out', quantidade: 10 },
  { mes: 'Nov', quantidade: 18 },
  { mes: 'Dez', quantidade: 14 },
];

const clientesPorCidade = [
  { cidade: 'São Paulo', quantidade: 5 },
  { cidade: 'Rio de Janeiro', quantidade: 1 },
  { cidade: 'Belo Horizonte', quantidade: 1 },
  { cidade: 'Campinas', quantidade: 1 },
  { cidade: 'Curitiba', quantidade: 1 },
  { cidade: 'Porto Alegre', quantidade: 1 },
];

const COLORS = ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'];

// Componente Card do Dashboard
const DashboardCard = ({ title, value, subtitle, icon: Icon, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-600',
    amber: 'bg-amber-50 text-amber-600',
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
};

// Componente Dashboard
const Dashboard = () => {
  const totalClientes = clientesMock.length;
  const clientesAtivos = clientesMock.filter(c => c.ativo).length;
  const clientesInativos = clientesMock.filter(c => !c.ativo).length;
  const pessoasFisicas = clientesMock.filter(c => c.tipoPessoa === 'F').length;
  const pessoasJuridicas = clientesMock.filter(c => c.tipoPessoa === 'J').length;
  const cadastrosMes = 14;
  const aniversariantes = 3;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Visão geral do sistema</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Total de Clientes"
          value={totalClientes}
          subtitle="Cadastrados no sistema"
          icon={Users}
          color="blue"
        />
        <DashboardCard
          title="Clientes Ativos"
          value={clientesAtivos}
          subtitle={`${clientesInativos} inativos`}
          icon={UserCheck}
          color="green"
        />
        <DashboardCard
          title="Pessoa Física"
          value={pessoasFisicas}
          subtitle={`${pessoasJuridicas} pessoa jurídica`}
          icon={User}
          color="purple"
        />
        <DashboardCard
          title="Cadastros no Mês"
          value={cadastrosMes}
          subtitle={`${aniversariantes} aniversariantes`}
          icon={CalendarDays}
          color="amber"
        />
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Cadastros por Mês */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Cadastros por Mês</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cadastrosPorMes}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="mes" tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
                <Bar dataKey="quantidade" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico de Clientes por Cidade */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Clientes por Cidade</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={clientesPorCidade}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="quantidade"
                  nameKey="cidade"
                  label={({ cidade, percent }) => `${cidade} (${(percent * 100).toFixed(0)}%)`}
                  labelLine={false}
                >
                  {clientesPorCidade.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// Modal de Confirmação de Exclusão
const ModalConfirmacao = ({ isOpen, onClose, onConfirm, clienteNome }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
        <div className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-full">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Confirmar Exclusão</h3>
              <p className="text-gray-500 text-sm mt-1">Esta ação não pode ser desfeita.</p>
            </div>
          </div>
          <p className="mt-4 text-gray-600">
            Tem certeza que deseja excluir o cliente <strong>{clienteNome}</strong>?
          </p>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
};

// Modal de Visualização do Cliente
const ModalVisualizacao = ({ isOpen, onClose, cliente }) => {
  if (!isOpen || !cliente) return null;

  // Fechar com ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header Fixo */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Dados do Cliente</h2>
            <p className="text-sm text-gray-500">Visualização completa</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors group"
            title="Fechar (ESC)"
          >
            <X size={22} className="text-gray-400 group-hover:text-red-600" />
          </button>
        </div>

        {/* Content com Scroll */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Status Badge */}
          <div className="flex items-center gap-3 mb-6">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              cliente.ativo 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              {cliente.ativo ? 'Ativo' : 'Inativo'}
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
              {cliente.tipoPessoa === 'F' ? 'Pessoa Física' : 'Pessoa Jurídica'}
            </span>
          </div>

          {/* Dados Principais */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                Dados Principais
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500">Nome / Razão Social</label>
                  <p className="text-gray-800 font-medium">{cliente.nome}</p>
                </div>
                {cliente.nomeFantasia && (
                  <div>
                    <label className="text-xs text-gray-500">Nome Fantasia</label>
                    <p className="text-gray-800 font-medium">{cliente.nomeFantasia}</p>
                  </div>
                )}
                <div>
                  <label className="text-xs text-gray-500">{cliente.tipoPessoa === 'F' ? 'CPF' : 'CNPJ'}</label>
                  <p className="text-gray-800 font-medium">{cliente.cpfCnpj}</p>
                </div>
                {cliente.dataNascimento && (
                  <div>
                    <label className="text-xs text-gray-500">Data de Nascimento</label>
                    <p className="text-gray-800 font-medium">
                      {new Date(cliente.dataNascimento).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Contato */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                Contato
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-gray-400" />
                  <div>
                    <label className="text-xs text-gray-500">Celular</label>
                    <p className="text-gray-800 font-medium">{cliente.celular}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-gray-400" />
                  <div>
                    <label className="text-xs text-gray-500">E-mail</label>
                    <p className="text-gray-800 font-medium">{cliente.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Endereço */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                Endereço
              </h3>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-gray-400 mt-1" />
                <div>
                  <p className="text-gray-800 font-medium">
                    {cliente.logradouro}, {cliente.numero}
                  </p>
                  <p className="text-gray-600">
                    {cliente.bairro} - {cliente.cidade}/{cliente.uf}
                  </p>
                  <p className="text-gray-500 text-sm">CEP: {cliente.cep}</p>
                </div>
              </div>
            </div>

            {/* Melhorias Futuras - Desabilitadas */}
            <div className="pt-4 border-t border-gray-100">
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                Informações Adicionais
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 bg-gray-50 rounded-lg text-center opacity-50">
                  <p className="text-2xl font-bold text-gray-400">0</p>
                  <p className="text-xs text-gray-400">Contatos</p>
                  <p className="text-xs text-blue-500 mt-1">Em breve</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg text-center opacity-50">
                  <p className="text-2xl font-bold text-gray-400">0</p>
                  <p className="text-xs text-gray-400">Endereços</p>
                  <p className="text-xs text-blue-500 mt-1">Em breve</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg text-center opacity-50">
                  <p className="text-2xl font-bold text-gray-400">0</p>
                  <p className="text-xs text-gray-400">Interações</p>
                  <p className="text-xs text-blue-500 mt-1">Em breve</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Fixo */}
        <div className="flex justify-end px-6 py-4 bg-gray-50 border-t border-gray-100 shrink-0 rounded-b-xl">
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
          >
            <X size={18} />
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

// Modal de Cadastro/Edição
const ModalCadastro = ({ isOpen, onClose, cliente, onSave }) => {
  const [formData, setFormData] = useState({
    tipoPessoa: 'F',
    nome: '',
    nomeFantasia: '',
    cpfCnpj: '',
    dataNascimento: '',
    email: '',
    celular: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: '',
    ativo: true,
    observacoes: ''
  });

  const [buscandoCep, setBuscandoCep] = useState(false);

  useEffect(() => {
    if (cliente) {
      setFormData({
        ...cliente,
        dataNascimento: cliente.dataNascimento || ''
      });
    } else {
      setFormData({
        tipoPessoa: 'F',
        nome: '',
        nomeFantasia: '',
        cpfCnpj: '',
        dataNascimento: '',
        email: '',
        celular: '',
        cep: '',
        logradouro: '',
        numero: '',
        complemento: '',
        bairro: '',
        cidade: '',
        uf: '',
        ativo: true,
        observacoes: ''
      });
    }
  }, [cliente, isOpen]);

  // Fechar com ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const buscarCep = async () => {
    const cep = formData.cep.replace(/\D/g, '');
    if (cep.length !== 8) return;

    setBuscandoCep(true);
    // Simulação de busca de CEP
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        logradouro: 'Avenida Exemplo',
        bairro: 'Centro',
        cidade: 'São Paulo',
        uf: 'SP'
      }));
      setBuscandoCep(false);
    }, 500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-3xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header Fixo */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {cliente ? 'Editar Cliente' : 'Novo Cliente'}
            </h2>
            <p className="text-sm text-gray-500">
              {cliente ? 'Atualize os dados do cliente' : 'Preencha os dados do novo cliente'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors group"
            title="Fechar (ESC)"
          >
            <X size={22} className="text-gray-400 group-hover:text-red-600" />
          </button>
        </div>

        {/* Form com Scroll */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Tipo de Pessoa */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Pessoa
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tipoPessoa"
                    value="F"
                    checked={formData.tipoPessoa === 'F'}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-gray-700">Pessoa Física</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tipoPessoa"
                    value="J"
                    checked={formData.tipoPessoa === 'J'}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-gray-700">Pessoa Jurídica</span>
                </label>
              </div>
            </div>

            {/* Dados Principais */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {formData.tipoPessoa === 'F' ? 'Nome Completo' : 'Razão Social'} *
                </label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder={formData.tipoPessoa === 'F' ? 'Digite o nome completo' : 'Digite a razão social'}
                />
              </div>

              {formData.tipoPessoa === 'J' && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome Fantasia
                  </label>
                  <input
                    type="text"
                    name="nomeFantasia"
                    value={formData.nomeFantasia}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Digite o nome fantasia"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {formData.tipoPessoa === 'F' ? 'CPF' : 'CNPJ'} *
                </label>
                <input
                  type="text"
                  name="cpfCnpj"
                  value={formData.cpfCnpj}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder={formData.tipoPessoa === 'F' ? '000.000.000-00' : '00.000.000/0001-00'}
                />
              </div>

              {formData.tipoPessoa === 'F' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data de Nascimento
                  </label>
                  <input
                    type="date"
                    name="dataNascimento"
                    value={formData.dataNascimento}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              )}
            </div>

            {/* Contato */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                Contato
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="email@exemplo.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Celular
                  </label>
                  <input
                    type="text"
                    name="celular"
                    value={formData.celular}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>
            </div>

            {/* Endereço */}
            <div>
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
                Endereço
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    CEP
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="cep"
                      value={formData.cep}
                      onChange={handleChange}
                      onBlur={buscarCep}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="00000-000"
                    />
                    {buscandoCep && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="md:col-span-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Logradouro
                  </label>
                  <input
                    type="text"
                    name="logradouro"
                    value={formData.logradouro}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Rua, Avenida, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Número
                  </label>
                  <input
                    type="text"
                    name="numero"
                    value={formData.numero}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="123"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Complemento
                  </label>
                  <input
                    type="text"
                    name="complemento"
                    value={formData.complemento}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Apto, Sala, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bairro
                  </label>
                  <input
                    type="text"
                    name="bairro"
                    value={formData.bairro}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Bairro"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    UF
                  </label>
                  <select
                    name="uf"
                    value={formData.uf}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
                  >
                    <option value="">UF</option>
                    <option value="AC">AC</option>
                    <option value="AL">AL</option>
                    <option value="AP">AP</option>
                    <option value="AM">AM</option>
                    <option value="BA">BA</option>
                    <option value="CE">CE</option>
                    <option value="DF">DF</option>
                    <option value="ES">ES</option>
                    <option value="GO">GO</option>
                    <option value="MA">MA</option>
                    <option value="MT">MT</option>
                    <option value="MS">MS</option>
                    <option value="MG">MG</option>
                    <option value="PA">PA</option>
                    <option value="PB">PB</option>
                    <option value="PR">PR</option>
                    <option value="PE">PE</option>
                    <option value="PI">PI</option>
                    <option value="RJ">RJ</option>
                    <option value="RN">RN</option>
                    <option value="RS">RS</option>
                    <option value="RO">RO</option>
                    <option value="RR">RR</option>
                    <option value="SC">SC</option>
                    <option value="SP">SP</option>
                    <option value="SE">SE</option>
                    <option value="TO">TO</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cidade
                  </label>
                  <input
                    type="text"
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Cidade"
                  />
                </div>
              </div>
            </div>

            {/* Status e Observações */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="ativo"
                  name="ativo"
                  checked={formData.ativo}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="ativo" className="text-gray-700 cursor-pointer">
                  Cliente ativo
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observações
              </label>
              <textarea
                name="observacoes"
                value={formData.observacoes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                placeholder="Observações adicionais sobre o cliente..."
              />
            </div>

            {/* Melhorias Futuras */}
            <div className="p-4 bg-gray-50 rounded-lg border border-dashed border-gray-200">
              <p className="text-sm text-gray-500 font-medium mb-2">Funcionalidades futuras:</p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-500">
                  📇 Múltiplos Contatos
                </span>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-500">
                  📍 Múltiplos Endereços
                </span>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-500">
                  📜 Histórico de Interações
                </span>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-500">
                  📎 Anexos
                </span>
              </div>
            </div>
          </div>

          {/* Footer Fixo */}
          <div className="flex justify-between items-center gap-3 px-6 py-4 bg-gray-50 border-t border-gray-100 shrink-0 rounded-b-xl">
            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-2 px-5 py-2.5 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
            >
              <X size={18} />
              Fechar
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              <Save size={18} />
              {cliente ? 'Salvar Alterações' : 'Cadastrar Cliente'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Componente Lista de Clientes
const ListaClientes = ({ onOpenCadastro }) => {
  const [clientes, setClientes] = useState(clientesMock);
  const [busca, setBusca] = useState('');
  const [modalVisualizacao, setModalVisualizacao] = useState({ isOpen: false, cliente: null });
  const [modalExclusao, setModalExclusao] = useState({ isOpen: false, cliente: null });

  const clientesFiltrados = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(busca.toLowerCase())
  );

  const handleExcluir = () => {
    setClientes(prev => prev.filter(c => c.id !== modalExclusao.cliente.id));
    setModalExclusao({ isOpen: false, cliente: null });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Clientes</h1>
          <p className="text-gray-500 mt-1">{clientesFiltrados.length} clientes encontrados</p>
        </div>
        <button
          onClick={() => onOpenCadastro(null)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-sm"
        >
          <Plus size={20} />
          Novo Cliente
        </button>
      </div>

      {/* Busca */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Buscar por nome do cliente..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
        />
      </div>

      {/* Tabela com Scroll */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto max-h-[calc(100vh-320px)] overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-gray-50 z-10">
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Nome
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  CPF/CNPJ
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Cidade/UF
                </th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Celular
                </th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-center px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {clientesFiltrados.map((cliente) => (
                <tr key={cliente.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        cliente.tipoPessoa === 'F' ? 'bg-blue-100' : 'bg-purple-100'
                      }`}>
                        {cliente.tipoPessoa === 'F' ? (
                          <User size={18} className="text-blue-600" />
                        ) : (
                          <Building2 size={18} className="text-purple-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{cliente.nome}</p>
                        {cliente.nomeFantasia && (
                          <p className="text-sm text-gray-500">{cliente.nomeFantasia}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-mono text-sm">
                    {cliente.cpfCnpj}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {cliente.cidade}/{cliente.uf}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {cliente.celular}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                      cliente.ativo 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {cliente.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => setModalVisualizacao({ isOpen: true, cliente })}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Visualizar"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => onOpenCadastro(cliente)}
                        className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => setModalExclusao({ isOpen: true, cliente })}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {clientesFiltrados.length === 0 && (
          <div className="text-center py-12">
            <Users className="mx-auto text-gray-300 mb-3" size={48} />
            <p className="text-gray-500">Nenhum cliente encontrado</p>
            <p className="text-sm text-gray-400">Tente ajustar sua busca</p>
          </div>
        )}
      </div>

      {/* Modais */}
      <ModalVisualizacao
        isOpen={modalVisualizacao.isOpen}
        onClose={() => setModalVisualizacao({ isOpen: false, cliente: null })}
        cliente={modalVisualizacao.cliente}
      />

      <ModalConfirmacao
        isOpen={modalExclusao.isOpen}
        onClose={() => setModalExclusao({ isOpen: false, cliente: null })}
        onConfirm={handleExcluir}
        clienteNome={modalExclusao.cliente?.nome}
      />
    </div>
  );
};

// Componente Principal
export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalCadastro, setModalCadastro] = useState({ isOpen: false, cliente: null });

  const handleOpenCadastro = (cliente) => {
    setModalCadastro({ isOpen: true, cliente });
  };

  const handleCloseCadastro = () => {
    setModalCadastro({ isOpen: false, cliente: null });
  };

  const handleSaveCadastro = (formData) => {
    console.log('Salvando cliente:', formData);
    handleCloseCadastro();
    // Aqui iria a lógica de salvar no banco
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'clientes', label: 'Clientes', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
        sidebarOpen ? 'w-64' : 'w-20'
      }`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
          {sidebarOpen && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Users className="text-white" size={20} />
              </div>
              <span className="font-bold text-gray-800">CadClientes</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && (
                  <span className="font-medium">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-gray-800">
              {currentPage === 'dashboard' ? 'Dashboard' : 'Gestão de Clientes'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
              <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-semibold text-sm">AD</span>
              </div>
              {sidebarOpen && (
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-700">Admin</p>
                  <p className="text-xs text-gray-500">Administrador</p>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'clientes' && <ListaClientes onOpenCadastro={handleOpenCadastro} />}
        </div>
      </main>

      {/* Modal de Cadastro (Global) */}
      <ModalCadastro
        isOpen={modalCadastro.isOpen}
        onClose={handleCloseCadastro}
        cliente={modalCadastro.cliente}
        onSave={handleSaveCadastro}
      />
    </div>
  );
}
