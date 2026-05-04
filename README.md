# 📋 Orçamentos — React Native App
 
> Aplicativo mobile para gerenciamento de orçamentos, desenvolvido com React Native + Expo e TypeScript.
 
---
 
## 📱 Sobre o Projeto
 
O **Orçamentos** é um aplicativo mobile multiplataforma (Android, iOS e Web) que permite ao usuário criar, visualizar e gerenciar orçamentos de forma simples e intuitiva. O projeto foi desenvolvido com foco em boas práticas de desenvolvimento mobile utilizando o ecossistema Expo.
 
---
 
## 🚀 Tecnologias Utilizadas
 
| Tecnologia | Versão | Descrição |
|---|---|---|
| React Native | 0.81.5 | Framework mobile principal |
| Expo | ~54.0.33 | Plataforma de desenvolvimento |
| TypeScript | ~5.9.2 | Tipagem estática |
| React Navigation | ^7.x | Navegação entre telas |
| React Native Paper | ^5.15.1 | Componentes UI Material Design |
| RNEUI (React Native Elements) | ^5.0.0 | Biblioteca de UI components |
| AsyncStorage | 2.2.0 | Persistência de dados local |
| Expo Vector Icons | ^15.0.3 | Ícones |
 
---
 
## 📂 Estrutura do Projeto
 
```
OrcamentosReactNative/
├── assets/              # Imagens, fontes e recursos estáticos
├── src/                 # Código-fonte principal
│   └── rnvi-fonts/      # Fontes customizadas (react-native-vector-icons)
├── index.ts             # Entry point da aplicação
├── package.json         # Dependências e scripts
├── tsconfig.json        # Configuração do TypeScript
└── .gitignore
```
 
---
 
## ⚙️ Pré-requisitos
 
Antes de rodar o projeto, certifique-se de ter instalado:
 
- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) no seu celular (opcional, para testar no dispositivo físico)
---
 
## 🛠️ Como Rodar o Projeto
 
### 1. Clone o repositório
 
```bash
git clone https://github.com/WendellOliveiraDeveloper/OrcamentosReactNative.git
cd OrcamentosReactNative
```
 
### 2. Instale as dependências
 
```bash
npm install
```
 
### 3. Inicie o projeto
 
```bash
# Inicia o servidor Expo (QR Code para Expo Go)
npm start
 
# Ou escolha a plataforma diretamente:
npm run android   # Android (emulador ou dispositivo)
npm run ios       # iOS (somente macOS)
npm run web       # Navegador web
```
 
---
 
## 📦 Scripts Disponíveis
 
| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento Expo |
| `npm run android` | Roda no emulador/dispositivo Android |
| `npm run ios` | Roda no simulador/dispositivo iOS |
| `npm run web` | Roda no navegador web |
 
---
 
## 🧭 Navegação
 
O projeto utiliza o **React Navigation** com suporte a:
 
- `@react-navigation/native` — Integração base
- `@react-navigation/native-stack` — Navegação em pilha nativa (performática)
- `@react-navigation/stack` — Navegação em pilha com animações customizáveis
---
 
## 💾 Armazenamento de Dados
 
Os dados dos orçamentos são persistidos localmente no dispositivo utilizando o **AsyncStorage** (`@react-native-async-storage/async-storage`), garantindo que as informações fiquem salvas mesmo após fechar o app.
 
---
 
## 🎨 Interface
 
A UI do app combina dois poderosos sistemas de componentes:
 
- **React Native Paper** — Componentes seguindo o Material Design 3
- **RNEUI (React Native Elements UI)** — Componentes flexíveis e customizáveis
---
 
## 👨‍💻 Autor
 
**Wendell Oliveira**
- GitHub: [@WendellOliveiraDeveloper](https://github.com/WendellOliveiraDeveloper)
---
