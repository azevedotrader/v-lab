# 🚀 Guia de Deploy V-LAB no Vercel via GitHub

## Passo 1: Inicializar Git Localmente

Abra o PowerShell/Prompt na pasta `C:\Users\Gabi\Documents\Claude\Projects\V-LAB` e rode:

```bash
git init
git add .
git commit -m "Initial commit - V-LAB carousel generator"
```

---

## Passo 2: Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em **"+ New"** (canto superior esquerdo)
3. Nome do repositório: `v-lab` (ou similar)
4. **Não** marque "Initialize with README" (já temos arquivos)
5. Clique **"Create repository"**

---

## Passo 3: Conectar ao Repositório Remoto

Depois que criar o repositório, GitHub vai mostrar comandos. Use estes:

```bash
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/v-lab.git
git push -u origin main
```

*(Substitua `SEU_USUARIO` pelo seu usuário do GitHub)*

---

## Passo 4: Conectar no Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub (ou crie conta)
3. Clique **"Import Project"**
4. Cole a URL: `https://github.com/SEU_USUARIO/v-lab.git`
5. Clique **"Import"**
6. Vercel vai detectar que é **Vite** automaticamente
7. Em **"Build and Output Settings"**, configure:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
8. Clique **"Deploy"** 🎉

---

## Passo 5: Acessar no Celular

Depois do deploy, você vai receber uma URL tipo:
```
https://v-lab-xyz123.vercel.app
```

É só acessar essa URL no **celular** que funciona! 📱

---

## 🆘 Dúvidas?

- **Não tem conta GitHub?** Crie em [github.com/join](https://github.com/join)
- **Erro de credenciais?** Configure Git com: `git config --global user.name "Seu Nome"` e `git config --global user.email "seu@email.com"`
- **Erro no deploy?** Verifique se `dist/` está no `.gitignore` (vai ser criado pelo Vercel)
