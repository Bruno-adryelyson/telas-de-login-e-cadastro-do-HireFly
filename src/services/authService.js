const authService = {
    async login(email, password, userType) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (userType === 'aluno' && !email.endsWith('@ifce.edu.br')) {
                    reject(new Error('Alunos devem usar e-mail institucional @ifce.edu.br'));
                    return;
                }
                
                if ((email === 'aluno@ifce.edu.br' && password === '123456') ||
                    (email === 'empresa@teste.com' && password === '123456')) {
                    
                    const userData = {
                        id: 1,
                        name: email === 'aluno@ifce.edu.br' ? 'João Silva' : 'Tech Solutions',
                        email: email,
                        userType: userType
                    };
                    
                    localStorage.setItem('hirefly_user', JSON.stringify(userData));
                    resolve({ user: userData });
                } else {
                    reject(new Error('E-mail ou senha incorretos'));
                }
            }, 1500);
        });
    },

    async register(userData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: 'Conta criada com sucesso',
                    user: { id: Math.floor(Math.random() * 1000), ...userData }
                });
            }, 1500);
        });
    }
};

export default authService;