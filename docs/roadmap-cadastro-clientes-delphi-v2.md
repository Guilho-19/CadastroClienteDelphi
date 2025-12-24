# 📋 Projeto: Sistema de Cadastro de Clientes em Delphi

## Visão Geral

Um sistema de cadastro de clientes completo, indo além do básico CRUD para incluir funcionalidades que agregam valor real e ensinam conceitos importantes de desenvolvimento.

**Público-alvo:** Pequenas empresas, autônomos, profissionais liberais
**Objetivo educacional:** Aprender Delphi com um projeto real e evolutivo

---

## 🛠️ Stack Tecnológica

### Ambiente de Desenvolvimento
| Item | Tecnologia |
|------|------------|
| **IDE** | Delphi 12.1 Athens |
| **Framework** | VCL (Visual Component Library) |
| **Gráficos** | GDI+ (Winapi.GDIPOBJ, Winapi.GDIPAPI) |
| **Banco de Dados** | SQL Server 2022 (via Docker) |
| **Acesso a Dados** | FireDAC |
| **Controle de Versão** | Git + GitHub/GitLab |

### Bibliotecas Nativas do Delphi 12.1
```pascal
uses
  // HTTP e REST
  System.Net.HttpClient,        // Cliente HTTP moderno
  System.Net.HttpClientComponent,
  REST.Client,                  // Componentes REST
  REST.Response.Adapter,
  REST.Types,
  
  // JSON
  System.JSON,                  // Parser JSON nativo
  System.JSON.Types,
  System.JSON.Writers,
  System.JSON.Readers,
  
  // GDI+ (Gráficos avançados)
  Winapi.GDIPOBJ,               // Objetos GDI+ (TGPGraphics, TGPPen, TGPBrush)
  Winapi.GDIPAPI,               // API GDI+ de baixo nível
  Winapi.GDIPUTIL,              // Utilitários GDI+
  
  // Criptografia
  System.Hash,                  // MD5, SHA1, SHA256, SHA512
  System.NetEncoding,           // Base64
  
  // Utilitários
  System.RegularExpressions,    // Regex para validações
  System.Zip,                   // Compactação
  System.IOUtils,               // Manipulação de arquivos
  System.DateUtils,             // Funções de data
  System.StrUtils,              // Funções de string
  System.Generics.Collections;  // TList<T>, TDictionary<K,V>
```

### GDI+ - Gráficos Avançados

GDI+ será usado para renderização de gráficos customizados no Dashboard e elementos visuais modernos.

#### Exemplo: Desenhar Card com Bordas Arredondadas
```pascal
uses
  Winapi.GDIPOBJ, Winapi.GDIPAPI;

procedure DesenharCardArredondado(Canvas: TCanvas; Rect: TRect; Radius: Integer; 
  CorFundo, CorBorda: TColor);
var
  Graphics: TGPGraphics;
  Pen: TGPPen;
  Brush: TGPSolidBrush;
  Path: TGPGraphicsPath;
begin
  Graphics := TGPGraphics.Create(Canvas.Handle);
  try
    Graphics.SetSmoothingMode(SmoothingModeAntiAlias);
    
    // Criar path com bordas arredondadas
    Path := TGPGraphicsPath.Create;
    try
      Path.AddArc(Rect.Left, Rect.Top, Radius * 2, Radius * 2, 180, 90);
      Path.AddArc(Rect.Right - Radius * 2, Rect.Top, Radius * 2, Radius * 2, 270, 90);
      Path.AddArc(Rect.Right - Radius * 2, Rect.Bottom - Radius * 2, Radius * 2, Radius * 2, 0, 90);
      Path.AddArc(Rect.Left, Rect.Bottom - Radius * 2, Radius * 2, Radius * 2, 90, 90);
      Path.CloseFigure;
      
      // Preencher fundo
      Brush := TGPSolidBrush.Create(ColorRefToARGB(ColorToRGB(CorFundo)));
      try
        Graphics.FillPath(Brush, Path);
      finally
        Brush.Free;
      end;
      
      // Desenhar borda
      Pen := TGPPen.Create(ColorRefToARGB(ColorToRGB(CorBorda)), 1);
      try
        Graphics.DrawPath(Pen, Path);
      finally
        Pen.Free;
      end;
    finally
      Path.Free;
    end;
  finally
    Graphics.Free;
  end;
end;
```

#### Exemplo: Gráfico de Barras Simples
```pascal
procedure DesenharGraficoBarras(Canvas: TCanvas; Rect: TRect; 
  Valores: array of Integer; Cores: array of TColor);
var
  Graphics: TGPGraphics;
  Brush: TGPSolidBrush;
  I, BarWidth, MaxValor, BarHeight: Integer;
  BarRect: TGPRectF;
begin
  Graphics := TGPGraphics.Create(Canvas.Handle);
  try
    Graphics.SetSmoothingMode(SmoothingModeAntiAlias);
    
    MaxValor := 0;
    for I := 0 to High(Valores) do
      if Valores[I] > MaxValor then
        MaxValor := Valores[I];
    
    if MaxValor = 0 then Exit;
    
    BarWidth := (Rect.Width div Length(Valores)) - 10;
    
    for I := 0 to High(Valores) do
    begin
      BarHeight := Round((Valores[I] / MaxValor) * Rect.Height);
      
      BarRect.X := Rect.Left + (I * (BarWidth + 10)) + 5;
      BarRect.Y := Rect.Bottom - BarHeight;
      BarRect.Width := BarWidth;
      BarRect.Height := BarHeight;
      
      Brush := TGPSolidBrush.Create(ColorRefToARGB(ColorToRGB(Cores[I mod Length(Cores)])));
      try
        Graphics.FillRectangle(Brush, BarRect);
      finally
        Brush.Free;
      end;
    end;
  finally
    Graphics.Free;
  end;
end;
```

#### Onde usar GDI+ no projeto
| Local | Uso |
|-------|-----|
| Dashboard | Gráficos de barras, pizza, linhas |
| Cards | Bordas arredondadas, sombras |
| Badges | Status ativo/inativo com visual moderno |
| Ícones | Desenho dinâmico de indicadores |

---

## 📦 Componentes Gratuitos Recomendados

### 🎯 Essenciais (Instalar primeiro)

| Componente | Descrição | Link | Uso no Projeto |
|------------|-----------|------|----------------|
| **Boss** | Gerenciador de dependências (como npm/pip) | github.com/HashLoad/boss | Gerenciar libs |
| **Skia4Delphi** | Gráficos vetoriais, UI moderna (já incluso no Delphi 12) | skia4delphi.org | Dashboard, gráficos |
| **SVGIconImageList** | Ícones SVG escaláveis | github.com/EtheaDev/SVGIconImageList | Ícones nos botões/menus |

### 📊 Relatórios

| Componente | Descrição | Link | Observação |
|------------|-----------|------|------------|
| **Fortes Report CE** | Gerador de relatórios open source | github.com/fortesinformatica/fortesreport-ce | Gratuito, muito usado |
| **FRDesigner** | Designer visual para Fortes Report | (junto com Fortes Report) | Arrastar e soltar |

### 🎨 Interface e UX

| Componente | Descrição | Link | Uso no Projeto |
|------------|-----------|------|----------------|
| **JVCL** | 600+ componentes visuais | github.com/project-jedi/jvcl | Botões, edits, validadores |
| **JCL** | Biblioteca de utilitários | github.com/project-jedi/jcl | Funções auxiliares |
| **VirtualTreeView** | TreeView/Grid extremamente poderoso | github.com/TurboPack/VirtualTreeView | Listas avançadas |
| **TChromeTabs** | Abas estilo Chrome | github.com/norgepaul/TChromeTabs | Navegação por abas |
| **ATFlatControls** | Controles flat/modernos | github.com/AminAsadi/ATFlatControls | Botões flat |

### 🔐 Segurança

| Componente | Descrição | Link | Uso no Projeto |
|------------|-----------|------|----------------|
| **DCPCrypt** | Criptografia (AES, Blowfish, etc) | github.com/TurboPack/DCPcrypt | Hash de senhas |
| **LockBox 3** | Criptografia avançada | github.com/TurboPack/LockBox3 | Alternativa ao DCPCrypt |

### 📁 Utilitários

| Componente | Descrição | Link | Uso no Projeto |
|------------|-----------|------|----------------|
| **JsonDataObjects** | Parser JSON mais rápido | github.com/AhmetNuri/JsonDataObjects | Alternativa ao System.JSON |
| **mORMot2** | ORM + REST + muito mais | github.com/synopse/mORMot2 | ORM (opcional, avançado) |
| **CEF4Delphi** | Chromium Embedded | github.com/nicozanf/CEF4Delphi | Preview HTML |
| **Xlsx-Reader-Writer** | Ler/escrever Excel | github.com/nicozanf/xlsx-reader-writer | Exportar para Excel |

### 💡 Como Instalar via Boss

```bash
# Instalar Boss (uma vez)
# Baixar de: github.com/HashLoad/boss/releases

# No diretório do projeto
boss init

# Instalar dependências
boss install github.com/AminAsadi/ATFlatControls
boss install github.com/HashLoad/horse  # API REST (se precisar)
```

### 💡 Como Instalar Manualmente (GetIt)

1. Delphi → Tools → GetIt Package Manager
2. Buscar: "SVGIconImageList", "Skia4Delphi"
3. Instalar

---

## 🗺️ Roadmap de Desenvolvimento

### Fase 1: Fundação (Semanas 1-2)
> Objetivo: Estrutura básica funcionando

#### Tarefas
- [ ] Criar projeto VCL no Delphi 12.1
- [ ] Configurar Git e primeiro commit
- [ ] Definir estrutura de pastas do projeto
- [ ] Subir ambiente Docker com SQL Server
- [ ] Executar scripts de criação do banco
- [ ] Criar DataModule com conexão FireDAC
- [ ] Testar conexão com banco
- [ ] Form principal com menu básico

#### Configuração FireDAC para SQL Server
```pascal
// No DataModule
FDConnection1.Params.Clear;
FDConnection1.Params.Add('DriverID=MSSQL');
FDConnection1.Params.Add('Server=localhost');
FDConnection1.Params.Add('Port=1433');
FDConnection1.Params.Add('Database=CadastroClientes');
FDConnection1.Params.Add('User_Name=app_cadastro');
FDConnection1.Params.Add('Password=App@Cadastro123');
FDConnection1.Params.Add('ApplicationName=CadastroClientes');

// Configurações recomendadas
FDConnection1.TxOptions.AutoCommit := False;  // Controlar transações manualmente
FDConnection1.LoginPrompt := False;
```

#### Tabela Principal (SQL Server)
```sql
CREATE TABLE Clientes (
    Id                  INT IDENTITY(1,1) PRIMARY KEY,
    TipoPessoa          CHAR(1) NOT NULL,               -- F=Física, J=Jurídica
    Nome                NVARCHAR(100) NOT NULL,
    NomeFantasia        NVARCHAR(100) NULL,
    CpfCnpj             VARCHAR(18) NULL,
    RgIe                VARCHAR(20) NULL,
    DataNascimento      DATE NULL,
    Sexo                CHAR(1) NULL,                   -- M/F
    Email               VARCHAR(100) NULL,
    Telefone            VARCHAR(15) NULL,
    Celular             VARCHAR(15) NULL,
    WhatsApp            VARCHAR(15) NULL,
    
    -- Endereço Principal
    Cep                 VARCHAR(10) NULL,
    Logradouro          NVARCHAR(100) NULL,
    Numero              VARCHAR(10) NULL,
    Complemento         NVARCHAR(50) NULL,
    Bairro              NVARCHAR(50) NULL,
    Cidade              NVARCHAR(50) NULL,
    Uf                  CHAR(2) NULL,
    
    -- Controle
    Ativo               BIT DEFAULT 1,
    Observacoes         NVARCHAR(MAX) NULL,
    DataCadastro        DATETIME2 DEFAULT GETDATE(),
    DataAlteracao       DATETIME2 NULL,
    
    CONSTRAINT UQ_Clientes_CpfCnpj UNIQUE (CpfCnpj),
    CONSTRAINT CK_Clientes_TipoPessoa CHECK (TipoPessoa IN ('F', 'J'))
);

-- Índices
CREATE INDEX IX_Clientes_Nome ON Clientes(Nome);
CREATE INDEX IX_Clientes_CpfCnpj ON Clientes(CpfCnpj);
CREATE INDEX IX_Clientes_Cidade ON Clientes(Cidade);
```

#### Conceitos Aprendidos
- Estrutura de projeto Delphi 12.1
- Conexão FireDAC com SQL Server
- Docker para ambiente de desenvolvimento
- DataModule e componentização
- Git básico (init, commit, push)

---

### Fase 2: CRUD Básico (Semanas 3-4)
> Objetivo: Cadastro funcional completo

#### Tarefas
- [ ] Form de listagem com TDBGrid
- [ ] Form de cadastro/edição (modal)
- [ ] Validações básicas (campos obrigatórios)
- [ ] Máscara para CPF/CNPJ, telefone, CEP (TMaskEdit)
- [ ] Alternância Pessoa Física/Jurídica (TRadioGroup)
- [ ] Botões: Novo, Editar, Excluir, Pesquisar
- [ ] Confirmação antes de excluir (MessageDlg)
- [ ] Mensagens de feedback ao usuário
- [ ] StatusBar com informações

#### Estrutura de Forms
```
frmPrincipal (Main com menu)
├── frmListaClientes (Lista com grid)
│   └── frmCadastroCliente (Modal de cadastro/edição)
└── frmDashboard (Indicadores)
```

#### Componentes VCL Padrão Usados
```
TMainMenu          - Menu principal
TToolBar           - Barra de ferramentas
TPanel             - Containers
TDBGrid            - Grid de dados
TDBEdit            - Campos vinculados
TDBLookupComboBox  - Combos com lookup
TMaskEdit          - Máscaras (CPF, CEP, telefone)
TRadioGroup        - Seleção PF/PJ
TCheckBox          - Ativo/Inativo
TDateTimePicker    - Data de nascimento
TStatusBar         - Barra de status
TImageList         - Ícones (usar SVGIconImageList)
TActionList        - Ações centralizadas
```

#### Exemplo: Salvar Cliente
```pascal
procedure TfrmCadastroCliente.btnSalvarClick(Sender: TObject);
begin
  if not ValidarCampos then
    Exit;
    
  try
    if FClienteId = 0 then
      InserirCliente
    else
      AtualizarCliente;
      
    DmPrincipal.FDConnection.Commit;
    ModalResult := mrOk;
  except
    on E: Exception do
    begin
      DmPrincipal.FDConnection.Rollback;
      MessageDlg('Erro ao salvar: ' + E.Message, mtError, [mbOK], 0);
    end;
  end;
end;

function TfrmCadastroCliente.ValidarCampos: Boolean;
begin
  Result := False;
  
  if Trim(edtNome.Text) = '' then
  begin
    MessageDlg('Nome é obrigatório!', mtWarning, [mbOK], 0);
    edtNome.SetFocus;
    Exit;
  end;
  
  if not ValidarCpfCnpj(edtCpfCnpj.Text) then
  begin
    MessageDlg('CPF/CNPJ inválido!', mtWarning, [mbOK], 0);
    edtCpfCnpj.SetFocus;
    Exit;
  end;
  
  Result := True;
end;
```

#### Conceitos Aprendidos
- Data-aware components
- Validação de formulários
- Transações (Commit/Rollback)
- Máscaras de entrada
- Navegação entre forms
- Tratamento de exceções
- MessageDlg, ShowMessage

---

### Fase 3: Pesquisa e Filtros (Semana 5)
> Objetivo: Busca eficiente e inteligente

#### Tarefas
- [ ] Campo de busca rápida (pesquisa ao digitar - OnChange com Timer)
- [ ] Busca por nome (LIKE no SQL Server)
- [ ] Filtro por status (ativo/inativo)
- [ ] Ordenação por colunas (OnTitleClick do DBGrid)
- [ ] Contador de registros na StatusBar
- [ ] Limpar filtros

#### Exemplo de Busca com Timer (evita muitas queries)
```pascal
// Usar TTimer com Interval = 300ms
procedure TfrmListaClientes.edtBuscaChange(Sender: TObject);
begin
  TimerBusca.Enabled := False;
  TimerBusca.Enabled := True;  // Reinicia o timer
end;

procedure TfrmListaClientes.TimerBuscaTimer(Sender: TObject);
begin
  TimerBusca.Enabled := False;
  ExecutarBusca;
end;

procedure TfrmListaClientes.ExecutarBusca;
var
  Termo: string;
begin
  Termo := Trim(edtBusca.Text);
  
  qryClientes.Close;
  qryClientes.SQL.Clear;
  qryClientes.SQL.Add('SELECT * FROM Clientes');
  qryClientes.SQL.Add('WHERE 1=1');
  
  if Termo <> '' then
  begin
    qryClientes.SQL.Add('AND Nome LIKE :Termo');
    qryClientes.ParamByName('Termo').AsString := '%' + Termo + '%';
  end;
  
  if cbxApenasAtivos.Checked then
    qryClientes.SQL.Add('AND Ativo = 1');
    
  qryClientes.SQL.Add('ORDER BY Nome');
  qryClientes.Open;
  
  AtualizarStatusBar;
end;

procedure TfrmListaClientes.AtualizarStatusBar;
begin
  StatusBar1.Panels[0].Text := Format('%d cliente(s) encontrado(s)', [qryClientes.RecordCount]);
end;
```

#### Ordenação por Coluna
```pascal
procedure TfrmListaClientes.DBGrid1TitleClick(Column: TColumn);
begin
  if FOrdemAtual = Column.FieldName then
    FOrdemAsc := not FOrdemAsc
  else
  begin
    FOrdemAtual := Column.FieldName;
    FOrdemAsc := True;
  end;
  
  ExecutarBusca;  // Refaz a query com ORDER BY dinâmico
end;
```

#### Conceitos Aprendidos
- Busca com debounce (Timer)
- SQL parametrizado (evita SQL Injection)
- Ordenação dinâmica
- Performance em listas

---

### Fase 4: Integração com APIs (Semanas 6-7)
> Objetivo: Consultas externas automáticas

#### Tarefas
- [ ] Consulta de CEP (ViaCEP) - preenche endereço automático
- [ ] Consulta de CNPJ (BrasilAPI) - preenche dados da empresa
- [ ] Validação de CPF/CNPJ (algoritmo)
- [ ] Tratamento de erros de conexão
- [ ] Indicador de loading (cursor, label)

#### Unit de Serviço: Consulta CEP
```pascal
unit uServiceCEP;

interface

uses
  System.SysUtils, System.Classes, System.JSON,
  System.Net.HttpClient, System.Net.HttpClientComponent;

type
  TDadosEndereco = record
    Logradouro: string;
    Bairro: string;
    Cidade: string;
    UF: string;
    IBGE: string;
    Valido: Boolean;
    Erro: string;
  end;

  TServiceCEP = class
  public
    class function Consultar(const ACEP: string): TDadosEndereco;
  end;

implementation

class function TServiceCEP.Consultar(const ACEP: string): TDadosEndereco;
var
  HTTP: THTTPClient;
  Response: IHTTPResponse;
  JSON: TJSONObject;
  CEPLimpo: string;
begin
  Result.Valido := False;
  CEPLimpo := StringReplace(ACEP, '-', '', [rfReplaceAll]);
  CEPLimpo := StringReplace(CEPLimpo, '.', '', [rfReplaceAll]);
  
  if Length(CEPLimpo) <> 8 then
  begin
    Result.Erro := 'CEP deve ter 8 dígitos';
    Exit;
  end;

  HTTP := THTTPClient.Create;
  try
    try
      Response := HTTP.Get('https://viacep.com.br/ws/' + CEPLimpo + '/json/');
      
      if Response.StatusCode = 200 then
      begin
        JSON := TJSONObject.ParseJSONValue(Response.ContentAsString) as TJSONObject;
        try
          if JSON.GetValue('erro') <> nil then
          begin
            Result.Erro := 'CEP não encontrado';
            Exit;
          end;
          
          Result.Logradouro := JSON.GetValue<string>('logradouro');
          Result.Bairro := JSON.GetValue<string>('bairro');
          Result.Cidade := JSON.GetValue<string>('localidade');
          Result.UF := JSON.GetValue<string>('uf');
          Result.IBGE := JSON.GetValue<string>('ibge');
          Result.Valido := True;
        finally
          JSON.Free;
        end;
      end
      else
        Result.Erro := 'Erro na consulta: HTTP ' + Response.StatusCode.ToString;
    except
      on E: Exception do
        Result.Erro := 'Erro de conexão: ' + E.Message;
    end;
  finally
    HTTP.Free;
  end;
end;

end.
```

#### Uso no Form
```pascal
procedure TfrmCadastroCliente.edtCepExit(Sender: TObject);
var
  Endereco: TDadosEndereco;
begin
  if Length(Trim(edtCep.Text)) < 8 then
    Exit;
    
  Screen.Cursor := crHourGlass;
  lblStatus.Caption := 'Consultando CEP...';
  Application.ProcessMessages;
  try
    Endereco := TServiceCEP.Consultar(edtCep.Text);
    
    if Endereco.Valido then
    begin
      edtLogradouro.Text := Endereco.Logradouro;
      edtBairro.Text := Endereco.Bairro;
      edtCidade.Text := Endereco.Cidade;
      cbxUF.Text := Endereco.UF;
      edtNumero.SetFocus;
    end
    else
      MessageDlg(Endereco.Erro, mtWarning, [mbOK], 0);
  finally
    Screen.Cursor := crDefault;
    lblStatus.Caption := '';
  end;
end;
```

#### Validação de CPF/CNPJ
```pascal
unit uValidacoes;

interface

function ValidarCPF(const ACPF: string): Boolean;
function ValidarCNPJ(const ACNPJ: string): Boolean;
function ValidarCpfCnpj(const ADocumento: string): Boolean;

implementation

uses
  System.SysUtils, System.RegularExpressions;

function ApenasNumeros(const ATexto: string): string;
begin
  Result := TRegEx.Replace(ATexto, '\D', '');
end;

function ValidarCPF(const ACPF: string): Boolean;
var
  CPF: string;
  I, Soma, Resto, Digito1, Digito2: Integer;
begin
  Result := False;
  CPF := ApenasNumeros(ACPF);
  
  if Length(CPF) <> 11 then Exit;
  if TRegEx.IsMatch(CPF, '^(\d)\1{10}$') then Exit;  // Todos iguais
  
  // Primeiro dígito
  Soma := 0;
  for I := 1 to 9 do
    Soma := Soma + StrToInt(CPF[I]) * (11 - I);
  Resto := Soma mod 11;
  Digito1 := IfThen(Resto < 2, 0, 11 - Resto);
  
  // Segundo dígito
  Soma := 0;
  for I := 1 to 10 do
    Soma := Soma + StrToInt(CPF[I]) * (12 - I);
  Resto := Soma mod 11;
  Digito2 := IfThen(Resto < 2, 0, 11 - Resto);
  
  Result := (Digito1 = StrToInt(CPF[10])) and (Digito2 = StrToInt(CPF[11]));
end;

function ValidarCNPJ(const ACNPJ: string): Boolean;
var
  CNPJ: string;
  I, Soma, Resto, Digito1, Digito2: Integer;
  Pesos1: array[1..12] of Integer = (5,4,3,2,9,8,7,6,5,4,3,2);
  Pesos2: array[1..13] of Integer = (6,5,4,3,2,9,8,7,6,5,4,3,2);
begin
  Result := False;
  CNPJ := ApenasNumeros(ACNPJ);
  
  if Length(CNPJ) <> 14 then Exit;
  if TRegEx.IsMatch(CNPJ, '^(\d)\1{13}$') then Exit;
  
  // Primeiro dígito
  Soma := 0;
  for I := 1 to 12 do
    Soma := Soma + StrToInt(CNPJ[I]) * Pesos1[I];
  Resto := Soma mod 11;
  Digito1 := IfThen(Resto < 2, 0, 11 - Resto);
  
  // Segundo dígito
  Soma := 0;
  for I := 1 to 13 do
    Soma := Soma + StrToInt(CNPJ[I]) * Pesos2[I];
  Resto := Soma mod 11;
  Digito2 := IfThen(Resto < 2, 0, 11 - Resto);
  
  Result := (Digito1 = StrToInt(CNPJ[13])) and (Digito2 = StrToInt(CNPJ[14]));
end;

function ValidarCpfCnpj(const ADocumento: string): Boolean;
var
  Doc: string;
begin
  Doc := ApenasNumeros(ADocumento);
  if Length(Doc) = 11 then
    Result := ValidarCPF(Doc)
  else if Length(Doc) = 14 then
    Result := ValidarCNPJ(Doc)
  else
    Result := False;
end;

end.
```

#### Conceitos Aprendidos
- THTTPClient (nativo Delphi 12)
- Parsing de JSON
- Validações com Regex
- Tratamento de erros de rede
- Feedback visual ao usuário

---

### Fase 5: Relatórios e Exportação (Semana 8)
> Objetivo: Saída de dados profissional

#### Tarefas
- [ ] Instalar Fortes Report CE
- [ ] Relatório de lista de clientes
- [ ] Relatório de ficha individual
- [ ] Exportação para Excel (CSV)
- [ ] Exportação para PDF (via Fortes Report)

#### Instalando Fortes Report CE
```bash
# Via Boss
boss install github.com/fortesinformatica/fortesreport-ce

# Ou manual:
# 1. Baixar de github.com/fortesinformatica/fortesreport-ce
# 2. Abrir FortesReportCE.groupproj
# 3. Build All
# 4. Install nos pacotes design-time
```

#### Exportação CSV Simples (Nativo)
```pascal
procedure TfrmListaClientes.btnExportarExcelClick(Sender: TObject);
var
  Arquivo: TStringList;
  Linha: string;
  SaveDlg: TSaveDialog;
begin
  SaveDlg := TSaveDialog.Create(nil);
  try
    SaveDlg.Filter := 'Arquivo CSV|*.csv';
    SaveDlg.DefaultExt := 'csv';
    SaveDlg.FileName := 'clientes_' + FormatDateTime('yyyymmdd', Now);
    
    if not SaveDlg.Execute then Exit;
    
    Arquivo := TStringList.Create;
    try
      // Cabeçalho
      Arquivo.Add('"Nome";"CPF/CNPJ";"Cidade";"UF";"Celular";"Email";"Ativo"');
      
      // Dados
      qryClientes.First;
      while not qryClientes.Eof do
      begin
        Linha := Format('"%s";"%s";"%s";"%s";"%s";"%s";"%s"', [
          qryClientes.FieldByName('Nome').AsString,
          qryClientes.FieldByName('CpfCnpj').AsString,
          qryClientes.FieldByName('Cidade').AsString,
          qryClientes.FieldByName('Uf').AsString,
          qryClientes.FieldByName('Celular').AsString,
          qryClientes.FieldByName('Email').AsString,
          IfThen(qryClientes.FieldByName('Ativo').AsBoolean, 'Sim', 'Não')
        ]);
        Arquivo.Add(Linha);
        qryClientes.Next;
      end;
      
      Arquivo.SaveToFile(SaveDlg.FileName, TEncoding.UTF8);
      MessageDlg('Exportado com sucesso!', mtInformation, [mbOK], 0);
    finally
      Arquivo.Free;
    end;
  finally
    SaveDlg.Free;
  end;
end;
```

#### Conceitos Aprendidos
- Fortes Report CE (gratuito)
- Exportação de dados
- Geração de arquivos CSV
- TStringList e TEncoding

---

### Fase 6: Diferenciais (Semanas 9-10)
> Objetivo: Features que destacam o sistema

#### 6.1 Múltiplos Contatos
```sql
CREATE TABLE ClienteContatos (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    IdCliente       INT NOT NULL,
    TipoContato     VARCHAR(20) NOT NULL,
    Nome            NVARCHAR(100) NOT NULL,
    Cargo           NVARCHAR(50) NULL,
    Telefone        VARCHAR(15) NULL,
    Email           VARCHAR(100) NULL,
    Principal       BIT DEFAULT 0,
    CONSTRAINT FK_Contatos_Cliente FOREIGN KEY (IdCliente) REFERENCES Clientes(Id) ON DELETE CASCADE
);
```

#### 6.2 Múltiplos Endereços
```sql
CREATE TABLE ClienteEnderecos (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    IdCliente       INT NOT NULL,
    TipoEndereco    VARCHAR(20) NOT NULL,
    Descricao       NVARCHAR(50) NULL,
    Cep             VARCHAR(10) NOT NULL,
    Logradouro      NVARCHAR(100) NOT NULL,
    Numero          VARCHAR(10) NOT NULL,
    Complemento     NVARCHAR(50) NULL,
    Bairro          NVARCHAR(50) NOT NULL,
    Cidade          NVARCHAR(50) NOT NULL,
    Uf              CHAR(2) NOT NULL,
    Principal       BIT DEFAULT 0,
    CONSTRAINT FK_Enderecos_Cliente FOREIGN KEY (IdCliente) REFERENCES Clientes(Id) ON DELETE CASCADE
);
```

#### 6.3 Histórico de Interações
```sql
CREATE TABLE ClienteHistorico (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    IdCliente       INT NOT NULL,
    DataHora        DATETIME2 DEFAULT GETDATE(),
    TipoInteracao   VARCHAR(30) NOT NULL,
    Assunto         NVARCHAR(100) NULL,
    Descricao       NVARCHAR(MAX) NOT NULL,
    Usuario         NVARCHAR(100) NULL,
    CONSTRAINT FK_Historico_Cliente FOREIGN KEY (IdCliente) REFERENCES Clientes(Id) ON DELETE CASCADE
);
```

#### 6.4 Anexos/Documentos
```sql
CREATE TABLE ClienteAnexos (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    IdCliente       INT NOT NULL,
    TipoDocumento   VARCHAR(30) NOT NULL,
    NomeArquivo     NVARCHAR(255) NOT NULL,
    CaminhoArquivo  NVARCHAR(500) NOT NULL,
    DataUpload      DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_Anexos_Cliente FOREIGN KEY (IdCliente) REFERENCES Clientes(Id) ON DELETE CASCADE
);
```

#### Interface com TPageControl (Abas)
```pascal
// frmCadastroCliente terá:
PageControl1: TPageControl;
  tabDados: TTabSheet;        // Dados principais
  tabContatos: TTabSheet;     // Grid de contatos
  tabEnderecos: TTabSheet;    // Grid de endereços
  tabHistorico: TTabSheet;    // Timeline de interações
  tabAnexos: TTabSheet;       // Lista de arquivos
```

#### Conceitos Aprendidos
- TPageControl (abas)
- Master-Detail (cliente -> contatos/endereços)
- Grids editáveis
- Upload de arquivos

---

### Fase 7: UX e Polimento (Semana 11)
> Objetivo: Experiência profissional

#### Tarefas
- [ ] Instalar SVGIconImageList
- [ ] Aplicar VCL Styles (tema escuro/claro)
- [ ] Ícones SVG nos botões e menus
- [ ] Atalhos de teclado via TActionList
- [ ] Splash screen
- [ ] Tela "Sobre"
- [ ] Tooltips informativos
- [ ] Tratamento global de exceções

#### VCL Styles (Delphi 12.1)
```pascal
// Project > Options > Application > Appearance
// Selecionar: Windows11 Modern Light ou Windows11 Modern Dark

// Ou via código:
uses
  Vcl.Themes, Vcl.Styles;

procedure TfrmPrincipal.FormCreate(Sender: TObject);
begin
  TStyleManager.TrySetStyle('Windows11 Modern Light');
end;
```

#### TActionList para Atalhos
```pascal
// Criar TActionList no form principal
// Criar TAction para cada comando:

actNovoCliente:
  Caption = '&Novo'
  Hint = 'Novo cliente (F2)'
  ImageIndex = 0
  ShortCut = F2
  OnExecute = actNovoClienteExecute

actEditarCliente:
  Caption = '&Editar'
  Hint = 'Editar cliente (F3)'
  ImageIndex = 1
  ShortCut = F3
  OnExecute = actEditarClienteExecute

actExcluirCliente:
  Caption = 'E&xcluir'
  Hint = 'Excluir cliente (F4)'
  ImageIndex = 2
  ShortCut = F4
  OnExecute = actExcluirClienteExecute

actAtualizar:
  Caption = 'A&tualizar'
  Hint = 'Atualizar lista (F5)'
  ImageIndex = 3
  ShortCut = F5
  OnExecute = actAtualizarExecute
```

#### Atalhos Padrão
| Atalho | Ação |
|--------|------|
| F2 | Novo registro |
| F3 | Editar selecionado |
| F4 | Excluir selecionado |
| F5 | Atualizar lista |
| Ctrl+F | Focar na busca |
| Ctrl+P | Imprimir |
| Esc | Fechar form/cancelar |
| Ctrl+S | Salvar |

#### Tratamento Global de Exceções
```pascal
// No arquivo .dpr (projeto)
program CadastroClientes;

uses
  Vcl.Forms,
  uFrmPrincipal in 'Source\Forms\uFrmPrincipal.pas',
  uExceptionHandler in 'Source\Utils\uExceptionHandler.pas';

{$R *.res}

begin
  Application.Initialize;
  Application.MainFormOnTaskbar := True;
  
  // Handler global de exceções
  Application.OnException := TExceptionHandler.HandleException;
  
  Application.CreateForm(TfrmPrincipal, frmPrincipal);
  Application.Run;
end.

// uExceptionHandler.pas
unit uExceptionHandler;

interface

uses
  System.SysUtils, System.Classes, Vcl.Forms, Vcl.Dialogs;

type
  TExceptionHandler = class
  public
    class procedure HandleException(Sender: TObject; E: Exception);
  end;

implementation

class procedure TExceptionHandler.HandleException(Sender: TObject; E: Exception);
begin
  // Log do erro (opcional: salvar em arquivo)
  
  MessageDlg(
    'Ocorreu um erro inesperado:' + sLineBreak + sLineBreak +
    E.Message + sLineBreak + sLineBreak +
    'Por favor, contate o suporte.',
    mtError, [mbOK], 0
  );
end;

end.
```

---

### Fase 8: Recursos Avançados (Semanas 12-14)
> Objetivo: Features enterprise

#### 8.1 Controle de Usuários
```sql
CREATE TABLE Usuarios (
    Id              INT IDENTITY(1,1) PRIMARY KEY,
    Login           VARCHAR(50) NOT NULL UNIQUE,
    Senha           VARCHAR(255) NOT NULL,  -- Hash SHA256
    Nome            NVARCHAR(100) NOT NULL,
    Email           VARCHAR(100) NULL,
    Perfil          VARCHAR(20) NOT NULL,   -- 'Admin', 'Operador', 'Consulta'
    Ativo           BIT DEFAULT 1,
    UltimoAcesso    DATETIME2 NULL,
    DataCadastro    DATETIME2 DEFAULT GETDATE()
);

CREATE TABLE LogAuditoria (
    Id              BIGINT IDENTITY(1,1) PRIMARY KEY,
    DataHora        DATETIME2 DEFAULT GETDATE(),
    IdUsuario       INT NULL,
    Usuario         NVARCHAR(100) NULL,
    Acao            VARCHAR(20) NOT NULL,   -- INSERT, UPDATE, DELETE
    Tabela          VARCHAR(50) NULL,
    IdRegistro      INT NULL,
    DadosAnteriores NVARCHAR(MAX) NULL,     -- JSON
    DadosNovos      NVARCHAR(MAX) NULL      -- JSON
);
```

#### Hash de Senha (SHA256 nativo)
```pascal
uses
  System.Hash;

function GerarHashSenha(const ASenha: string): string;
begin
  Result := THashSHA2.GetHashString(ASenha, THashSHA2.TSHA2Version.SHA256);
end;

function ValidarSenha(const ASenha, AHash: string): Boolean;
begin
  Result := GerarHashSenha(ASenha) = AHash;
end;
```

#### 8.2 Dashboard com Skia4Delphi
```pascal
// Dashboard usando TSkPaintBox para gráficos customizados
// ou TChart (nativo) para gráficos simples

// Usando TChart nativo:
uses
  VCLTee.Chart, VCLTee.Series;

procedure TfrmDashboard.CarregarGraficoCadastros;
var
  Serie: TBarSeries;
begin
  Chart1.Series.Clear;
  Serie := TBarSeries.Create(Chart1);
  Chart1.AddSeries(Serie);
  
  qryDashboard.Close;
  qryDashboard.SQL.Text := 
    'SELECT FORMAT(DataCadastro, ''yyyy-MM'') AS Mes, COUNT(*) AS Qtd ' +
    'FROM Clientes ' +
    'WHERE DataCadastro >= DATEADD(MONTH, -6, GETDATE()) ' +
    'GROUP BY FORMAT(DataCadastro, ''yyyy-MM'') ' +
    'ORDER BY Mes';
  qryDashboard.Open;
  
  while not qryDashboard.Eof do
  begin
    Serie.Add(
      qryDashboard.FieldByName('Qtd').AsFloat,
      qryDashboard.FieldByName('Mes').AsString
    );
    qryDashboard.Next;
  end;
end;
```

#### 8.3 Backup do Banco
```pascal
procedure TfrmPrincipal.FazerBackup;
var
  BackupPath, BackupFile: string;
begin
  BackupPath := ExtractFilePath(Application.ExeName) + 'Backups\';
  ForceDirectories(BackupPath);
  
  BackupFile := BackupPath + 'CadastroClientes_' + 
                FormatDateTime('yyyymmdd_hhnnss', Now) + '.bak';
  
  qryUtil.SQL.Text := Format(
    'BACKUP DATABASE CadastroClientes TO DISK = ''%s'' WITH COMPRESSION',
    [BackupFile]
  );
  
  try
    Screen.Cursor := crHourGlass;
    qryUtil.ExecSQL;
    MessageDlg('Backup realizado com sucesso!' + sLineBreak + BackupFile, 
               mtInformation, [mbOK], 0);
  finally
    Screen.Cursor := crDefault;
  end;
end;
```

---

## 📁 Estrutura de Pastas do Projeto

```
CadastroClientes/
├── Source/
│   ├── Forms/
│   │   ├── uFrmPrincipal.pas          # Form principal + menu
│   │   ├── uFrmListaClientes.pas      # Grid de clientes
│   │   ├── uFrmCadastroCliente.pas    # Modal de cadastro
│   │   ├── uFrmDashboard.pas          # Dashboard
│   │   ├── uFrmLogin.pas              # Tela de login
│   │   ├── uFrmSplash.pas             # Splash screen
│   │   └── uFrmSobre.pas              # Sobre o sistema
│   │
│   ├── DataModules/
│   │   └── uDmPrincipal.pas           # Conexão + queries
│   │
│   ├── Services/
│   │   ├── uServiceCEP.pas            # Consulta ViaCEP
│   │   ├── uServiceCNPJ.pas           # Consulta CNPJ
│   │   └── uServiceCliente.pas        # CRUD de clientes
│   │
│   ├── Utils/
│   │   ├── uConstantes.pas            # Constantes globais
│   │   ├── uFuncoes.pas               # Funções utilitárias
│   │   ├── uValidacoes.pas            # CPF, CNPJ, Email
│   │   ├── uMensagens.pas             # Mensagens padronizadas
│   │   └── uExceptionHandler.pas      # Tratamento de exceções
│   │
│   └── Reports/
│       ├── rptListaClientes.fr3       # Fortes Report
│       └── rptFichaCliente.fr3
│
├── Database/
│   ├── docker-compose.yml             # SQL Server via Docker
│   └── scripts/
│       ├── 01_create_database.sql
│       ├── 02_create_tables.sql
│       └── 03_seed_data.sql
│
├── Resources/
│   ├── Icons/                         # Ícones SVG
│   └── Images/                        # Logo, splash
│
├── Output/                            # Executáveis compilados
├── Docs/
│   └── README.md
│
├── CadastroClientes.dproj
├── CadastroClientes.dpr
├── boss.json                          # Dependências Boss
└── .gitignore
```

---

## 📅 Cronograma Resumido

| Fase | Semanas | Entregável |
|------|---------|------------|
| 1. Fundação | 1-2 | Projeto + Docker + Conexão |
| 2. CRUD | 3-4 | Cadastro funcional |
| 3. Pesquisa | 5 | Busca inteligente |
| 4. APIs | 6-7 | CEP/CNPJ automático |
| 5. Relatórios | 8 | Fortes Report + CSV |
| 6. Diferenciais | 9-10 | Contatos, Endereços, Histórico |
| 7. Polimento | 11 | UX, ícones, atalhos |
| 8. Avançado | 12-14 | Usuários, Backup, Dashboard |

**Total estimado:** 14 semanas (3-4 meses) desenvolvendo aos finais de semana

---

## 🎯 Checklist de Componentes para Instalar

### Primeira Semana
- [ ] Delphi 12.1 instalado e licenciado
- [ ] Docker Desktop instalado
- [ ] Git instalado
- [ ] Boss instalado (gerenciador de dependências)
- [ ] SVGIconImageList (via GetIt)

### Quando Chegar na Fase 5
- [ ] Fortes Report CE (via Boss ou manual)

### Quando Chegar na Fase 7
- [ ] JVCL/JCL (opcional, para componentes extras)

---

## 💡 Dicas para o Aprendizado

1. **Comece simples** - Não pule fases, cada uma constrói sobre a anterior
2. **Git desde o dia 1** - Versione tudo, faça commits pequenos e frequentes
3. **Docker sempre rodando** - Suba o banco antes de abrir o Delphi
4. **Comente o código** - Seu eu do futuro agradece
5. **Teste sempre** - Cadastre dados reais, tente quebrar o sistema
6. **Use breakpoints** - F5 para debug, F8 para step over
7. **Consulte a documentação** - F1 no Delphi abre a ajuda do componente

---

## 📚 Recursos de Aprendizado

### Documentação Oficial
- [DocWiki Embarcadero](https://docwiki.embarcadero.com/RADStudio/en/Main_Page)
- [FireDAC Documentation](https://docwiki.embarcadero.com/RADStudio/en/FireDAC)

### Comunidade
- [Clube Delphi](https://www.clubedelphi.com.br/)
- [Delphi Praxis](https://en.delphipraxis.net/)
- [Stack Overflow - tag Delphi](https://stackoverflow.com/questions/tagged/delphi)

### YouTube
- Canal Clube Delphi
- Canal DevDojo (Alexandre Magno)
- Canal Delphi Summit

---

*Documento criado para projeto de aprendizado Delphi 12.1*
*Alexandre + Amigo | 2025*
