import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useSearchParams } from 'react-router-dom';


const questions = [
    {
        id: 1,
        icon: '😍',
        title: 'Como você avalia sua experiência geral no TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '😍', text: 'Excelente', value: 'excellent' },
            { icon: '😊', text: 'Boa', value: 'good' },
            { icon: '😐', text: 'Regular', value: 'regular' },
            { icon: '😞', text: 'Ruim', value: 'bad' }
        ]
    },
    {
        id: 2,
        icon: '🎬',
        title: 'Qual é o seu formato de vídeo favorito no TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '🎞️', text: 'Vídeo curto', value: 'short' },
            { icon: '🎥', text: 'Vídeo médio', value: 'medium' },
            { icon: '🏆', text: 'Vídeo longo', value: 'long' },
            { icon: '📺', text: 'Live', value: 'live' }
        ]
    },
    {
        id: 3,
        icon: '🔍',
        title: 'Como você descobre novos vídeos no TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '🎯', text: 'Feed "Para você"', value: 'foryou' },
            { icon: '👥', text: 'Seguindo criadores', value: 'following' },
            { icon: '🔍', text: 'Através de hashtags', value: 'hashtags' },
            { icon: '📊', text: 'Feed "Seguindo"', value: 'following_feed' },
            { icon: '💡', text: 'Recomendações', value: 'recommendations' }
        ]
    },
    {
        id: 4,
        icon: '⏰',
        title: 'Quantas horas por dia você passa no TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '⏱️', text: 'Menos de 1 hora', value: 'less_1h' },
            { icon: '⏰', text: '1 a 2 horas', value: '1_2h' },
            { icon: '🕐', text: '2 a 4 horas', value: '2_4h' },
            { icon: '🕓', text: '4 a 6 horas', value: '4_6h' },
            { icon: '🕕', text: 'Mais de 6 horas', value: 'more_6h' }
        ]
    },
    {
        id: 5,
        icon: '✨',
        title: 'O que te faz seguir um criador no TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '🎭', text: 'Conteúdo divertido', value: 'fun_content' },
            { icon: '📚', text: 'Conteúdo educativo', value: 'educational' },
            { icon: '💛', text: 'Conexão pessoal', value: 'personal' },
            { icon: '🔥', text: 'Participação em desafios', value: 'challenges' },
            { icon: '📅', text: 'Frequência de postagens', value: 'frequency' }
        ]
    },
    {
        id: 6,
        icon: '😂',
        title: 'Qual desses temas de conteúdo você mais gosta de assistir no TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '😂', text: 'Comédia', value: 'comedy' },
            { icon: '💃', text: 'Dança', value: 'dance' },
            { icon: '📖', text: 'Tutoriais e dicas', value: 'tutorials' },
            { icon: '📹', text: 'Vlogs diários', value: 'vlogs' },
            { icon: '💄', text: 'Moda e beleza', value: 'fashion' }
        ]
    },
    {
        id: 7,
        icon: '🌅',
        title: 'Qual horário do dia você mais usa o TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '🌅', text: 'Manhã', value: 'morning' },
            { icon: '🌞', text: 'Tarde', value: 'afternoon' },
            { icon: '🌙', text: 'Noite', value: 'night' },
            { icon: '🌃', text: 'Madrugada', value: 'dawn' }
        ]
    },
    {
        id: 8,
        icon: '📱',
        title: 'Qual seção do TikTok você mais acessa?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '🎯', text: 'Para Você', value: 'foryou' },
            { icon: '👥', text: 'Seguindo', value: 'following' },
            { icon: '📺', text: 'TikTok Live', value: 'live' },
            { icon: '🔍', text: 'Descobrir', value: 'discover' },
            { icon: '➕', text: 'Outro', value: 'other' }
        ]
    },
    {
        id: 9,
        icon: '💬',
        title: 'Com que frequência você comenta em vídeos do TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '💬', text: 'Sempre', value: 'always' },
            { icon: '🔄', text: 'Frequentemente', value: 'frequently' },
            { icon: '⏱️', text: 'Às vezes', value: 'sometimes' },
            { icon: '⚫', text: 'Raramente', value: 'rarely' },
            { icon: '🚫', text: 'Nunca', value: 'never' }
        ]
    },
    {
        id: 10,
        icon: '👆',
        title: 'Que tipo de interação você mais faz nos vídeos do TikTok?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '👆', text: 'Curtir', value: 'like' },
            { icon: '💬', text: 'Comentar', value: 'comment' },
            { icon: '📤', text: 'Compartilhar', value: 'share' },
            { icon: '💾', text: 'Salvar', value: 'save' },
            { icon: '🚫', text: 'Nenhuma', value: 'none' }
        ]
    },
    {
        id: 11,
        icon: '👤',
        title: 'Qual é a sua faixa etária?',
        subtitle: 'Selecione uma opção para continuar:',
        options: [
            { icon: '😊', text: '13-17 anos', value: '13_17' },
            { icon: '🎉', text: '18-24 anos', value: '18_24' },
            { icon: '😎', text: '25-34 anos', value: '25_34' },
            { icon: '👨', text: '35 anos ou mais', value: '35_plus' }
        ]
    },
];

const questionValues = [
    { min: 35, max: 65 },
    { min: 30, max: 60 },
    { min: 40, max: 70 },
    { min: 45, max: 75 },
    { min: 35, max: 55 },
    { min: 50, max: 80 },
    { min: 25, max: 45 },
    { min: 55, max: 85 },
    { min: 30, max: 50 },
    { min: 40, max: 60 },
    { min: 45, max: 65 }
];

const Screen = {
    SPLASH: 'splash',
    INITIAL: 'initial',
    QUIZ: 'quiz',
    WIN_MODAL: 'win_modal',
    FINAL: 'final',
    WITHDRAW: 'withdraw',
    TAX: 'tax',
    CHECKOUT: 'checkout', // Novo estado para a tela de Checkout
    SAQUE_LIBERADO: 'saque_liberado',
};

const notificationData = [
    { name: 'Lucas Marques', action: 'acabou de sacar', location: 'SP', value: 459.87 },
    { name: 'Maria Silva', action: 'acabou de sacar', location: 'MG', value: 215.30 },
    { name: 'João Pereira', action: 'acabou de sacar', location: 'RJ', value: 378.90 },
    { name: 'Ana Oliveira', action: 'acabou de sacar', location: 'BA', value: 120.00 },
    { name: 'Pedro Costa', action: 'acabou de sacar', location: 'PR', value: 89.45 },
    { name: 'Luiza Ribeiro', action: 'acabou de sacar', location: 'RS', value: 55.60 },
    { name: 'Carlos Santos', action: 'acabou de sacar', location: 'PE', value: 333.10 },
    { name: 'Juliana Almeida', action: 'acabou de sacar', location: 'DF', value: 510.25 },
    { name: 'Rafaela Fernandes', action: 'acabou de sacar', location: 'SC', value: 99.99 },
    { name: 'Fernando Gomes', action: 'acabou de sacar', location: 'CE', value: 420.75 },
    { name: 'Isabela Diniz', action: 'acabou de sacar', location: 'GO', value: 650.00 },
    { name: 'Matheus Castro', action: 'acabou de sacar', location: 'AM', value: 300.50 },
    { name: 'Larissa Lima', action: 'acabou de sacar', location: 'MS', value: 150.00 },
    { name: 'Bruno Rocha', action: 'acabou de sacar', location: 'MT', value: 25.00 },
    { name: 'Mariana Pires', action: 'acabou de sacar', location: 'PA', value: 50.00 },
    { name: 'Gustavo Fonseca', action: 'acabou de sacar', location: 'TO', value: 280.90 },
    { name: 'Carolina Neves', action: 'acabou de sacar', location: 'RO', value: 110.15 },
    { name: 'Alexandre Martins', action: 'acabou de sacar', location: 'AC', value: 395.20 },
    { name: 'Daniela Ferreira', action: 'acabou de sacar', location: 'RR', value: 480.00 },
    { name: 'Diego Barbosa', action: 'acabou de sacar', location: 'AP', value: 195.70 },
    { name: 'Vitória Nunes', action: 'acabou de sacar', location: 'MA', value: 70.00 },
    { name: 'Felipe Soares', action: 'acabou de sacar', location: 'PI', value: 225.50 },
    { name: 'Helena Costa', action: 'acabou de sacar', location: 'RN', value: 410.00 },
    { name: 'Thiago Mendes', action: 'acabou de sacar', location: 'PB', value: 315.65 }
];

const NotificationPopup = ({ notification }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 5000);
        return () => clearTimeout(timer);
    }, [notification]);

    if (!notification) return null;

    const formattedValue = notification.value ? `R$ ${notification.value.toFixed(2).replace('.', ',')}` : '';

    return (
        <div className={`
            fixed top-4 left-4 p-4 bg-black bg-opacity-70 backdrop-blur-sm rounded-lg shadow-lg text-white max-w-xs
            transition-all duration-500 ease-out z-50
            ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
        `}>
            <p className="font-bold text-sm">
                <span className="text-[#FE2C55]">{notification.name}</span>
                <span className="text-gray-400 font-normal"> ({notification.location})</span>
            </p>
            {notification.type === 'join' ? (
                <p className="text-xs text-gray-400">{notification.action}</p>
            ) : (
                <p className="text-xs text-gray-400">acabou de sacar <span className="text-[#1ED760] font-bold">{formattedValue}</span></p>
            )}
        </div>
    );
};

const QuizScreen = ({ question, onSelectOption }) => {
    const [selectedOption, setSelectedOption] = useState(null);

    // O useEffect foi adicionado para resetar o estado quando a pergunta muda
    useEffect(() => {
        setSelectedOption(null);
    }, [question.id]);

    const handleConfirm = () => {
        const questionValue = questionValues[question.id - 1];
        const earnedAmount = Math.random() * (questionValue.max - questionValue.min) + questionValue.min;
        const roundedAmount = Math.round(earnedAmount * 100) / 100;
        onSelectOption(roundedAmount);
    };

    return (
        <div className="flex-1 p-6 flex flex-col items-center justify-center min-h-screen">
            <div className="question-enter w-full max-w-lg">
                <div className="text-center mb-8">
                    <div className="text-6xl mb-4 icon-bounce">{question.icon}</div>
                    <h2 className="text-xl font-bold text-white mb-4">{question.title}</h2>
                    <p className="text-gray-400">{question.subtitle}</p>
                </div>

                <div className="space-y-4 mb-8">
                    {question.options.map((option, index) => (
                        <div
                            key={index}
                            className={`
                                cursor-pointer rounded-lg p-4 flex items-center transition-all duration-300
                                bg-[#24252A] border-2 border-transparent
                                hover:border-[#FE2C55] hover:shadow-lg
                                ${selectedOption === index ? 'selected border-[#FE2C55] bg-red-600 bg-opacity-20' : ''}
                            `}
                            onClick={() => setSelectedOption(index)}
                        >
                            <div className="text-2xl mr-4">{option.icon}</div>
                            <span className="flex-1 text-white font-medium">{option.text}</span>
                            <div className={`
                                w-5 h-5 rounded-full border-2 flex items-center justify-center
                                transition-all duration-300
                                ${selectedOption === index ? 'border-red-500 bg-red-500' : 'border-gray-500'}
                            `}>
                                {selectedOption === index && (
                                    <div className="w-2 h-2 rounded-full bg-white transition-opacity duration-300"></div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    onClick={handleConfirm}
                    disabled={selectedOption === null}
                    className={`
                        w-full font-bold py-4 rounded-lg transition-all duration-300 ripple
                        ${selectedOption !== null ? 'bg-[#FE2C55] text-white hover:bg-[#E6284C]' : 'bg-gray-700 text-gray-400 cursor-not-allowed'}
                    `}
                >
                    Confirmar
                </button>

                <div className="text-center mt-4">
                    <p className="text-sm text-gray-500">🎁 Concorra a um bônus adicional</p>
                    <p className="text-xs text-gray-500 mt-2">
                        Ao participar das atividades de recompensa, você concorda com nossos
                        <span className="text-[#FE2C55] underline">Termos e Condições</span>.
                    </p>
                </div>
            </div>
        </div>
    );
};

const WinModal = ({ amount, onContinue }) => {
    useEffect(() => {
        const createConfetti = () => {
            const confettiContainer = document.createElement('div');
            confettiContainer.classList.add('confetti-container');
            document.body.appendChild(confettiContainer);
    
            for (let i = 0; i < 200; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                confetti.style.left = `${Math.random() * 100}vw`;
                confetti.style.animationDelay = `${Math.random() * 0.5}s`;
                confetti.style.animationDuration = `${2 + Math.random() * 1.5}s`;
                confetti.style.backgroundColor = Math.random() > 0.5 ? '#FE2C55' : '#F8F9FA';
                confettiContainer.appendChild(confetti);
            }
    
            const cleanupTimer = setTimeout(() => {
                confettiContainer.remove();
            }, 5000);
    
            return () => clearTimeout(cleanupTimer);
        };
        
        createConfetti();
    }, []);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="relative bg-[#1a1c24] rounded-2xl p-8 mx-4 max-w-sm w-full text-center border-2 border-[#FE2C55] shadow-lg shadow-[#fe2c5560]">
                <div className="celebration-icon mb-4 bg-[#FE2C55] rounded-full flex items-center justify-center mx-auto w-20 h-20 shadow-lg shadow-[#fe2c5590]">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-white" viewBox="0 0 52 52">
                        <path fill="currentColor" d="M38.253 15.336L20.354 33.235 13.747 26.628 11.24 29.135 20.354 38.253 40.76 17.847 38.253 15.336z"/>
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Parabéns! 🎉</h3>
                <p className="text-gray-300 mb-2">Você acaba de ganhar</p>
                <p className="text-4xl font-bold text-[#1ED760] mb-4">R$ {amount.toFixed(2).replace('.', ',')}</p>
                <p className="text-sm text-gray-400 mb-8">
                    Continue respondendo para ganhar até<br/>
                    <span className="font-bold text-[#FE2C55]">R$ 600,00</span>
                </p>
                <button
                    onClick={onContinue}
                    className="w-full bg-[#FE2C55] text-white font-bold py-4 rounded-lg hover:bg-[#E6284C] transition-colors ripple"
                >
                    Continuar
                </button>
            </div>
        </div>
    );
};

const FinalScreen = ({ totalEarnings, onWithdraw }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-white">
            <div className="text-center max-w-sm">
                <div className="w-16 h-16 bg-[#FE2C55] rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-scale">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">
                    Parabéns, você concluiu<br/>
                    o Quiz!
                </h2>
                <p className="text-gray-400 mb-4">
                    Você respondeu todas as perguntas e<br/>
                    atingiu 100% de progresso.
                </p>
                <p className="text-sm text-gray-500 mb-8">
                    Sua dedicação foi recompensada! Agora você<br/>
                    pode sacar seu prêmio acumulado de forma<br/>
                    rápida e segura.
                </p>
            </div>
            <div className="bg-gray-800 rounded-2xl p-6 mb-8 w-full max-w-sm">
                <p className="text-center text-gray-400 mb-2">Total Acumulado</p>
                <p className="text-center text-4xl font-bold text-[#FE2C55]">R$ {totalEarnings.toFixed(2).replace('.', ',')}</p>
            </div>
            <button
                onClick={onWithdraw}
                className="w-full max-w-sm bg-[#FE2C55] text-white font-bold py-4 rounded-lg hover:bg-[#E6284C] transition-colors"
            >
                Sacar Recompensa
            </button>
        </div>
    );
};

const WithdrawScreen = ({ totalEarnings, onTaxScreen }) => {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [pixType, setPixType] = useState('cpf');
    const [pixKey, setPixKey] = useState('');
    const [showPixValueError, setShowPixValueError] = useState(false);
    const [showPixKeyError, setShowPixKeyError] = useState(false);
    const [pixErrorMessage, setPixErrorMessage] = useState('');
    const [pixErrorExample, setPixErrorExample] = useState('');

    const formatBRL = (amount) => {
        return `R$ ${amount.toFixed(2).replace('.', ',')}`;
    };

    const validatePixKey = () => {
        let isValid = true;
        let errorMessage = '';
        let errorExample = '';
        const cleanedPixKey = pixKey.replace(/\D/g, '');

        switch (pixType) {
            case 'cpf':
                if (!/^\d{11}$/.test(cleanedPixKey)) {
                    isValid = false;
                    errorMessage = 'CPF inválido! O CPF deve conter 11 dígitos.';
                    errorExample = 'Exemplo: 12345678901';
                }
                break;
            case 'email':
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pixKey)) {
                    isValid = false;
                    errorMessage = 'E-mail inválido! Verifique o formato.';
                    errorExample = 'Exemplo: seu-email@exemplo.com';
                }
                break;
            case 'telefone':
                if (!/^\d{10,11}$/.test(cleanedPixKey)) {
                    isValid = false;
                    errorMessage = 'Telefone inválido! Verifique se contém DDD e número.';
                    errorExample = 'Exemplo: 11987654321';
                }
                break;
            case 'chave-aleatoria':
                if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(pixKey)) {
                    isValid = false;
                    errorMessage = 'Chave aleatória inválida! O formato é um UUID.';
                    errorExample = 'Exemplo: f81d4fae-7dec-11d0-a765-00a0c91e6bf6';
                }
                break;
            default:
                break;
        }

        setPixErrorMessage(errorMessage);
        setPixErrorExample(errorExample);
        return isValid;
    };

    const handleWithdraw = () => {
        if (!selectedAmount) {
            setShowPixValueError(true);
            return;
        }
        setShowPixValueError(false);

        if (!validatePixKey()) {
            setShowPixKeyError(true);
            return;
        }
        setShowPixKeyError(false);

        onTaxScreen();
    };

    const amounts = [10.00, 50.00, 100.00];

    return (
        <div className="min-h-screen bg-[#161823] flex flex-col items-center">
            <header className="bg-[#161823] shadow-sm border-b border-gray-800 p-4 flex items-center justify-between w-full">
                <div className="flex items-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
                    </svg>
                    <span className="font-bold text-lg ml-2 text-white">Resgatar recompensas</span>
                </div>
            </header>

            <div className="p-4 space-y-4 w-full max-w-sm">
                {showPixValueError && (
                    <div className="notification mb-4 p-4 bg-red-900 bg-opacity-30 border border-red-700 rounded-xl">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 mr-3">
                                <span className="text-xl">⚠️</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-red-300 text-sm font-medium">Selecione um valor para saque!</p>
                                <p className="text-red-500 text-xs mt-1">Escolha uma das opções disponíveis</p>
                            </div>
                        </div>
                    </div>
                )}
                {showPixKeyError && (
                    <div className="notification mb-4 p-4 bg-red-900 bg-opacity-30 border border-red-700 rounded-xl">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 mr-3">
                                <span className="text-xl">⚠️</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-red-300 text-sm font-medium">{pixErrorMessage}</p>
                                <p className="text-red-500 text-xs mt-1">{pixErrorExample}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="bg-[#24252A] rounded-2xl p-4 text-white flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm">Saldo Disponível</p>
                        <p className="text-2xl font-bold">{formatBRL(totalEarnings)}</p>
                    </div>
                    <div className="w-10 h-10 bg-[#FFD400] rounded-full flex items-center justify-center">
                        <span className="text-black font-bold">₿</span>
                    </div>
                </div>

                <div className="bg-[#24252A] rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Sacar dinheiro</h3>

                    <div className="flex items-center mb-6">
                        <div className="w-3 h-8 bg-[#1ED760] rounded-full mr-3"></div>
                        <div>
                            <p className="font-bold text-white">PIX</p>
                            <p className="text-sm text-gray-400">Transferência instantânea</p>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h4 className="font-medium text-gray-300 mb-3">Valor do saque</h4>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                            {amounts.map(amount => (
                                <button
                                    key={amount}
                                    onClick={() => setSelectedAmount(amount)}
                                    className={`
                                        amount-btn border-2 rounded-lg p-3 text-center font-medium transition-colors
                                        ${selectedAmount === amount ? 'selected border-[#FE2C55] bg-red-500 bg-opacity-10 text-white' : 'border-gray-700 hover:border-[#FE2C55] text-gray-400'}
                                    `}
                                >
                                    {formatBRL(amount)}
                                </button>
                            ))}
                            <button
                                onClick={() => setSelectedAmount(totalEarnings)}
                                className={`
                                    amount-btn border-2 rounded-lg p-3 text-center font-medium transition-colors
                                    ${selectedAmount === totalEarnings ? 'selected border-[#FE2C55] bg-red-500 bg-opacity-10 text-white' : 'border-gray-700 hover:border-[#FE2C55] text-gray-400'}
                                `}
                            >
                                {formatBRL(totalEarnings)}
                            </button>
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-300 font-medium mb-2">Tipo de chave PIX</label>
                        <select
                            value={pixType}
                            onChange={(e) => setPixType(e.target.value)}
                            className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE2C55] text-white"
                        >
                            <option value="cpf">CPF</option>
                            <option value="email">E-mail</option>
                            <option value="telefone">Telefone</option>
                            <option value="chave-aleatoria">Chave Aleatória</option>
                        </select>
                    </div>

                    <div className="mb-6">
                        <label className="block text-gray-300 font-medium mb-2">Chave PIX</label>
                        <input
                            type="text"
                            value={pixKey}
                            onChange={(e) => setPixKey(e.target.value)}
                            placeholder="Digite sua chave PIX"
                            className={`
                                w-full p-3 bg-gray-800 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE2C55] text-white
                                ${showPixKeyError ? 'input-error border-red-500' : 'border-gray-700'}
                            `}
                        />
                    </div>

                    <button
                        onClick={handleWithdraw}
                        className="w-full bg-[#FE2C55] text-white font-bold py-4 rounded-lg hover:bg-[#E6284C] transition-colors"
                    >
                        Realizar Saque
                    </button>
                </div>
            </div>
        </div>
    );
};

const TaxScreen = ({ onUnlockScreen, totalEarnings }) => {
    return (
        <div className="min-h-screen bg-[#161823] flex flex-col items-center p-6 text-white">
            <header className="bg-[#161823] shadow-sm border-b border-gray-800 p-4 flex items-center justify-between w-full">
                <div className="flex items-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
                    </svg>
                    <span className="font-bold text-lg ml-2">TikTok</span>
                </div>
                <div className="text-lg font-bold">R$ {totalEarnings.toFixed(2).replace('.', ',')}</div>
            </header>

            <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-sm">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-[#FE2C55] rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-6">Taxa de Cadastro</h2>
                    <p className="text-gray-400 mb-2">
                        Segundo as diretrizes do <span className="text-[#FE2C55] font-medium">Banco Central do Brasil</span>, solicitamos uma confirmação de identidade de <span className="text-[#FE2C55] font-bold">R$ 19,98</span> para garantir a autenticidade dos participantes.
                    </p>
                    <div className="bg-green-900 bg-opacity-30 border border-green-700 rounded-lg p-4 mb-8 mt-6">
                        <p className="text-green-400 text-sm">
                            💚 O dinheiro será <span className="font-bold">totalmente reembolsado</span> entre <span className="font-bold">1 a 5 minutos</span> junto ao saldo acumulado.
                        </p>
                    </div>
                </div>

                <div className="w-full max-w-sm space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-white">Taxa obrigatória</p>
                            <p className="text-sm text-gray-400">Obrigatório para realizar o saque dos seus ganhos.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-blue-900 bg-opacity-30 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0-2.08-.402-2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-white">Valor reembolsável</p>
                            <p className="text-sm text-gray-400">Você recebe os R$ 19,98 de volta após finalizar.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-blue-900 bg-opacity-30 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                        </svg>
                    </div>
                        <div>
                            <p className="font-medium text-white">Garantia de segurança</p>
                            <p className="text-sm text-gray-400">Seu pagamento é seguro e protegido por Banco Central do Brasil.</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={onUnlockScreen}
                    className="w-full max-w-sm bg-[#FE2C55] text-white font-bold py-4 rounded-lg hover:bg-[#E6284C] transition-colors"
                >
                    REALIZAR SAQUE
                </button>
            </div>
        </div>
    );
};

const SplashScreen = () => (
    <div className="fixed inset-0 flex flex-col justify-center items-center bg-[#161823] z-50">
        <svg className="w-24 h-24 text-white animate-pulse" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
        </svg>
        <span className="mt-4 text-xl font-bold text-white">TikTok</span>
    </div>
);

const InitialScreen = ({ onStartQuiz, email, setEmail, emailError }) => {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-[#161823] text-white">
            <div className="floating-emoji emoji-1">💰</div>
            <div className="floating-emoji emoji-2">🎉</div>
            <div className="floating-emoji emoji-3">⭐</div>

            <div className="max-w-md w-full text-center animate-loader">
                <div className="flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
                    </svg>
                    <h1 className="text-2xl font-bold ml-2">TikTok Rewards</h1>
                </div>

                <p className="text-gray-400 mb-4">
                    Participe da pesquisa e ganhe recompensas.
                </p>

                <div className="bg-gray-800 rounded-full px-4 py-2 mb-4 inline-block">
                    <span className="text-gray-300 text-sm">🗓️ 01 de jan - 01 de dez</span>
                </div>

                <h2 className="text-2xl font-bold leading-tight mb-4">
                    🎉 Conclua a nossa<br />
                    pesquisa e ganhe até<br />
                    <span className="text-[#FF2D54] text-4xl font-extrabold">R$600</span> em<br />
                    recompensas
                </h2>

                <p className="text-gray-400 mb-8">
                    Participe da nossa pesquisa exclusiva e seja<br />
                    recompensado por sua opinião.
                </p>

                <div className="w-full">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu-email@exemplo.com"
                        className={`w-full p-4 bg-gray-800 border-none rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FE2C55] ${emailError ? 'ring-red-500' : ''}`}
                    />
                    <button
                        onClick={onStartQuiz}
                        className="w-full mt-4 bg-[#FE2C55] text-white font-bold py-4 rounded-lg hover:bg-[#E6284C] transition-colors ripple"
                    >
                        Continuar
                    </button>
                </div>

                <p className="text-xs text-gray-500 mt-4">
                    Ao participar das atividades de recompensa, você concorda com nossos
                    <span className="text-[#FE2C55] underline">Termos e Condições</span>.
                </p>
            </div>
        </div>
    );
};

// Componente para a tela de Desbloqueio
const UnlockScreen = ({ totalEarnings }) => {
    const [isButtonEnabled, setIsButtonEnabled] = useState(false);
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        // Set up notification timer
        const startNotificationTimer = () => {
            const delay = Math.floor(Math.random() * (7000 - 3000 + 1)) + 3000;
            const timer = setTimeout(() => {
                const randomNotification = notificationData[Math.floor(Math.random() * notificationData.length)];
                setNotification(randomNotification);
                startNotificationTimer();
            }, delay);
            return () => clearTimeout(timer);
        };
        const timer = startNotificationTimer();
        return () => clearTimeout(timer);
    }, []);

    const handleVideoTimeUpdate = (e) => {
        const activationTime = 5; // Tempo em segundos para ativar o botão
        if (e.currentTarget.currentTime >= activationTime && !isButtonEnabled) {
            setIsButtonEnabled(true);
        }
    };

    const handleUnlock = () => {
        // Redireciona o usuário para o URL especificado
        window.location.href = 'https://go.paradisepagbr.com/48lsneceje';
    };

    return (
        <div className="min-h-screen bg-[#161823] flex flex-col items-center p-6 text-white">
            <style>
                {`
                    body {
                        font-family: 'Poppins', sans-serif;
                        background-color: #161823;
                        color: #fff;
                    }
                    .ripple {
                        position: relative;
                        overflow: hidden;
                    }
                    .ripple:after {
                        content: "";
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        width: 5px;
                        height: 5px;
                        background: rgba(255, 255, 255, 0.4);
                        opacity: 0;
                        border-radius: 100%;
                        transform: scale(1, 1) translate(-50%, -50%);
                        transform-origin: 100% 100%;
                    }
                    .ripple:focus:after {
                        animation: rippleEffect 1s forwards;
                    }
                    @keyframes rippleEffect {
                        0% {
                            transform: scale(1, 1) translate(-50%, -50%);
                            opacity: 0.4;
                        }
                        100% {
                            transform: scale(200, 200) translate(-50%, -50%);
                            opacity: 0;
                        }
                    }
                `}
            </style>
            
            <header className="bg-[#161823] shadow-sm border-b border-gray-800 p-4 flex items-center justify-between w-full max-w-sm mb-4">
                <div className="flex items-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
                    </svg>
                    <span className="font-bold text-lg ml-2">TikTok</span>
                </div>
                <div className="text-lg font-bold">R$ {totalEarnings.toFixed(2).replace('.', ',')}</div>
            </header>

            <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-sm">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-[#FE2C55] rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">Desbloqueio de Saldo</h2>
                    <p className="text-gray-400 mb-8">
                        Assista ao vídeo para liberar seu saque e garantir<br/>
                        acesso vitalício à plataforma.
                    </p>
                </div>

                <div className="w-full max-w-sm mb-8 flex justify-center">
                    <div className="bg-black rounded-2xl overflow-hidden relative" style={{ width: '280px', aspectRatio: '9/16' }}>
                        <video
                            id="unlock-video"
                            className="w-full h-full object-cover"
                            autoPlay
                            playsInline
                            controlsList="nodownload nofullscreen"
                            onTimeUpdate={handleVideoTimeUpdate}
                        >
                            <source src="/vsl-tiktok.mp4" type="video/mp4"/>
                            Seu navegador não suporta o elemento de vídeo.
                        </video>
                    </div>
                </div>

                <button
                    onClick={handleUnlock}
                    disabled={!isButtonEnabled}
                    className={`
                        w-full max-w-sm font-bold py-4 rounded-lg transition-all duration-300 ripple
                        ${isButtonEnabled ? 'bg-[#FE2C55] text-white hover:bg-[#E6284C]' : 'bg-gray-700 text-gray-400 cursor-not-allowed'}
                    `}
                >
                    DESBLOQUEAR AGORA
                </button>
            </div>
            <NotificationPopup notification={notification} />
        </div>
    );
};

// Componente para a nova tela de Checkout
const CheckoutScreen = ({ totalEarnings }) => {
    const handleProceedToCheckout = () => {
        window.location.href = 'https://pay.hotmart.com/L78945612K?checkoutMode=10';
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#161823] text-white">
            <header className="bg-[#161823] shadow-sm border-b border-gray-800 p-4 flex items-center justify-between w-full">
                <div className="flex items-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
                    </svg>
                    <span className="font-bold text-lg ml-2">TikTok</span>
                </div>
                <div className="text-lg font-bold">R$ {totalEarnings.toFixed(2).replace('.', ',')}</div>
            </header>
            <div className="text-center max-w-sm">
                <div className="w-16 h-16 bg-[#1ED760] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10l3 3m0 0l-3 3m3-3h18"></path>
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">Confirmação de Transação</h2>
                <p className="text-gray-400 mb-4">
                    Seu saque está pronto para ser processado. Finalize a transação para receber seu prêmio.
                </p>
                <div className="bg-gray-800 rounded-2xl p-6 mb-8 w-full">
                    <p className="text-center text-gray-400 mb-2">Valor a ser pago</p>
                    <p className="text-center text-4xl font-bold text-[#1ED760]">R$ 19,98</p>
                    <p className="text-sm text-gray-400 mt-2">
                        O valor será reembolsado junto ao seu saldo acumulado.
                    </p>
                </div>
                <button
                    onClick={handleProceedToCheckout}
                    className="w-full bg-[#FE2C55] text-white font-bold py-4 rounded-lg hover:bg-[#E6284C] transition-colors"
                >
                    IR PARA O CHECKOUT
                </button>
            </div>
        </div>
    );
};

// Componente para a tela de Saque Liberado original
const SaqueLiberadoScreen = () => {
    const [searchParams] = useSearchParams();
    const total = searchParams.get('total');

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#161823] text-white">
            <div className="text-center max-w-sm">
                <div className="w-16 h-16 bg-[#1ED760] rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-scale">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15l-3-3m0 0l3-3m-3 3h8M12 4v16"></path>
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">
                    Saque Liberado! 🎉
                </h2>
                <p className="text-gray-400 mb-4">
                    Sua confirmação foi concluída com sucesso.<br />
                    O valor total está liberado para saque.
                </p>
                <div className="bg-gray-800 rounded-2xl p-6 mb-8 w-full">
                    <p className="text-center text-gray-400 mb-2">Total Acumulado Liberado</p>
                    <p className="text-center text-4xl font-bold text-[#1ED760]">R$ {total ? parseFloat(total).toFixed(2).replace('.', ',') : '0,00'}</p>
                </div>
            </div>
        </div>
    );
};

const App = () => {
    const [currentScreen, setCurrentScreen] = useState(Screen.SPLASH);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [totalEarnings, setTotalEarnings] = useState(0);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState(false);
    const [earnedAmount, setEarnedAmount] = useState(0);
    const [notification, setNotification] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const splashTimer = setTimeout(() => {
            setCurrentScreen(Screen.INITIAL);
        }, 2000);
        return () => clearTimeout(splashTimer);
    }, []);

    useEffect(() => {
        const startNotificationTimer = () => {
            const delay = Math.floor(Math.random() * (15000 - 3000 + 1)) + 3000;
            console.log(`Próxima notificação em ${delay / 1000} segundos.`);
            return setTimeout(() => {
                const randomNotification = notificationData[Math.floor(Math.random() * notificationData.length)];
                setNotification(randomNotification);
                startNotificationTimer();
            }, delay);
        };
        const timer = startNotificationTimer();
        return () => clearTimeout(timer);
    }, []);

    const handleStartQuiz = () => {
        if (!email.includes('@')) {
            setEmailError(true);
            return;
        }
        setEmailError(false);
        setCurrentScreen(Screen.QUIZ);
    };

    const handleConfirmAnswer = (amount) => {
        setTotalEarnings(prevTotal => prevTotal + amount);
        setEarnedAmount(amount);
        setCurrentScreen(Screen.WIN_MODAL);
    };

    const handleContinueQuiz = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
            setCurrentScreen(Screen.QUIZ);
        } else {
            setCurrentScreen(Screen.FINAL);
        }
    };

    const handleWithdraw = () => {
        setCurrentScreen(Screen.WITHDRAW);
    };

    const handleTaxScreen = () => {
        setCurrentScreen(Screen.TAX);
    };

    const handleUnlockScreen = () => {
        const total = totalEarnings.toFixed(2);
        navigate(`/desbloqueio?total=${total}`);
    };

    const handleCheckoutScreen = () => {
        navigate(`/checkout`);
    };

    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;

    const renderScreen = () => {
        switch (currentScreen) {
            case Screen.SPLASH:
                return <SplashScreen />;
            case Screen.INITIAL:
                return <InitialScreen onStartQuiz={handleStartQuiz} email={email} setEmail={setEmail} emailError={emailError} />;
            case Screen.QUIZ:
                return (
                    <div className="bg-[#161823] min-h-screen text-white">
                        <header className="bg-[#161823] shadow-sm border-b border-gray-800 p-4 flex items-center justify-between">
                            <div className="flex items-center">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
                                </svg>
                                <span className="font-bold text-lg ml-2">TikTok</span>
                            </div>
                            <div className="flex items-center text-sm font-bold">
                                <span className="text-gray-400 mr-2">R$ {totalEarnings.toFixed(2).replace('.', ',')}</span>
                                <button className="bg-gray-800 text-gray-400 px-3 py-1 rounded-full text-xs font-bold opacity-60">SACAR</button>
                            </div>
                        </header>
                        <div className="bg-[#161823] px-4 py-2 border-b border-gray-800">
                            <div className="text-center">
                                <span className="bg-gray-800 text-gray-400 px-3 py-1 rounded-full text-sm">
                                        Pergunta {currentQuestionIndex + 1} de {questions.length}
                                </span>
                            </div>
                            <div className="mt-3 bg-gray-800 rounded-full h-2">
                                <div className="bg-[#FE2C55] h-2 rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
                            </div>
                        </div>
                        <QuizScreen question={questions[currentQuestionIndex]} onSelectOption={handleConfirmAnswer} totalEarnings={totalEarnings} />
                    </div>
                );
            case Screen.WIN_MODAL:
                return (
                    <>
                        <div className="bg-[#161823] min-h-screen text-white">
                            <header className="bg-[#161823] shadow-sm border-b border-gray-800 p-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7a8.16 8.16 0 0 0 4.77 1.52v-3.83a4.85 4.85 0 0 1-1.04 0z"></path>
                                    </svg>
                                    <span className="font-bold text-lg ml-2">TikTok</span>
                                </div>
                                <div className="flex items-center text-sm font-bold">
                                    <span className="text-gray-400 mr-2">R$ {totalEarnings.toFixed(2).replace('.', ',')}</span>
                                    <button className="bg-gray-800 text-gray-400 px-3 py-1 rounded-full text-xs font-bold opacity-60">SACAR</button>
                                </div>
                            </header>
                            <div className="bg-[#161823] px-4 py-2 border-b border-gray-800">
                                <div className="text-center">
                                    <span className="bg-gray-800 text-gray-400 px-3 py-1 rounded-full text-sm">
                                        Pergunta {currentQuestionIndex + 1} de {questions.length}
                                    </span>
                                </div>
                                <div className="mt-3 bg-gray-800 rounded-full h-2">
                                    <div className="bg-[#FE2C55] h-2 rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
                                </div>
                            </div>
                            <QuizScreen question={questions[currentQuestionIndex]} onSelectOption={() => {}} totalEarnings={totalEarnings} />
                        </div>
                        <WinModal amount={earnedAmount} onContinue={handleContinueQuiz} />
                    </>
                );
            case Screen.FINAL:
                return <FinalScreen totalEarnings={totalEarnings} onWithdraw={handleWithdraw} />;
            case Screen.WITHDRAW:
                return <WithdrawScreen totalEarnings={totalEarnings} onTaxScreen={handleTaxScreen} />;
            case Screen.TAX:
                return <TaxScreen totalEarnings={totalEarnings} onUnlockScreen={handleUnlockScreen} />;
            case Screen.CHECKOUT:
                return <CheckoutScreen totalEarnings={totalEarnings} />;
            default:
                return null;
        }
    };

    return (
        <div className="bg-[#161823] min-h-screen font-sans">
            <style>
                {`
                    /* Ripple effect */
                    .ripple {
                        position: relative;
                        overflow: hidden;
                    }
                    .ripple:after {
                        content: "";
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        width: 5px;
                        height: 5px;
                        background: rgba(255, 255, 255, 0.4);
                        opacity: 0;
                        border-radius: 100%;
                        transform: scale(1, 1) translate(-50%, -50%);
                        transform-origin: 100% 100%;
                    }
                    .ripple:focus:after {
                        animation: rippleEffect 1s forwards;
                    }
                    @keyframes rippleEffect {
                        0% { transform: scale(1, 1) translate(-50%, -50%); opacity: 0.4; }
                        100% { transform: scale(200, 200) translate(-50%, -50%); opacity: 0; }
                    }

                    /* General styles */
                    body {
                        font-family: 'Poppins', sans-serif;
                        background-color: #161823;
                        color: #fff;
                    }

                    /* Animation for question entrance */
                    @keyframes slideUp {
                        from { transform: translateY(20px); opacity: 0; }
                        to { transform: translateY(0); opacity: 1; }
                    }
                    .question-enter { animation: slideUp 0.6s ease-out forwards; }

                    /* Loader animation */
                    @keyframes loader {
                        0% { opacity: 0; transform: translateY(10px); }
                        100% { opacity: 1; transform: translateY(0); }
                    }
                    .animate-loader { animation: loader 0.6s ease-out forwards; }

                    /* Emoji entrance animation */
                    @keyframes emojiEntrance {
                        0% { opacity: 0; transform: scale(0) rotate(-180deg); }
                        50% { opacity: 0.8; transform: scale(1.2) rotate(-90deg); }
                        100% { transform: scale(1) rotate(0deg); }
                    }

                    /* Emoji float animation */
                    @keyframes floatEmoji {
                        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
                        25% { transform: translateY(-20px) rotate(5deg); opacity: 0.9; }
                        50% { transform: translateY(-40px) rotate(-5deg); opacity: 0.8; }
                        75% { transform: translateY(-20px) rotate(3deg); opacity: 0.9; }
                    }
                    .floating-emoji {
                        position: absolute;
                        font-size: 2.5rem;
                        pointer-events: none;
                        animation: emojiEntrance 1s ease-out forwards, floatEmoji 6s ease-in-out infinite 1.5s;
                    }
                    .emoji-1 { animation-delay: 0.8s; top: 10%; left: 8%; }
                    .emoji-2 { animation-delay: 1.5s; top: 80%; left: 15%; }
                    .emoji-3 { animation-delay: 2.2s; top: 35%; right: 8%; }

                    /* Celebration icon animation */
                    @keyframes celebrationPop {
                        0% { transform: scale(0); opacity: 0; }
                        80% { transform: scale(1.2); opacity: 1; }
                        100% { transform: scale(1); }
                    }
                    .celebration-icon {
                        animation: celebrationPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                    }
                    /* Confetti animation */
                    .confetti-container {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        pointer-events: none;
                        overflow: hidden;
                        z-index: 50;
                    }
                    .confetti {
                        position: absolute;
                        width: 10px;
                        height: 10px;
                        border-radius: 50%;
                        animation: confettiFall 4s linear forwards;
                        opacity: 0;
                    }
                    @keyframes confettiFall {
                        0% { transform: translateY(-100px) rotateZ(0deg); opacity: 1; }
                        100% { transform: translateY(100vh) rotateZ(360deg); opacity: 0; }
                    }

                    /* Option card styles */
                    .option-card {
                        transition: all 0.2s ease;
                        background-color: #24252A;
                        border-color: #555;
                    }
                    .option-card:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
                    }
                    .option-card.selected {
                        border: 2px solid transparent;
                        background: #FE2C55;
                        box-shadow: 0 4px 15px rgba(255, 45, 84, 0.3);
                        color: #fff;
                    }
                    .option-card.selected .option-radio {
                        border-color: #fff;
                        background-color: #fff;
                    }
                    .option-card.selected .option-radio-dot {
                        background-color: #FE2C55;
                        opacity: 1;
                    }
                    .option-radio {
                        transition: background-color 0.2s ease, border-color 0.2s ease;
                        width: 1.5rem;
                        height: 1.5rem;
                        border: 2px solid #555;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .option-radio-dot {
                        width: 0.75rem;
                        height: 0.75rem;
                        border-radius: 50%;
                        opacity: 0;
                        transition: opacity 0.2s ease;
                    }

                    /* Notification styles */
                    .notification { animation: bounceIn 0.6s ease-out forwards; }
                    /* Error validation */
                    .input-error { border-color: #EF4444 !important; box-shadow: 0 0 10px rgba(239, 68, 68, 0.3) !important; }

                    /* Shake effect on error */
                    @keyframes shake {
                        0%, 100% { transform: translateX(0); }
                        25% { transform: translateX(-5px); }
                        75% { transform: translateX(5px); }
                    }
                    
                    /* Bounce icon animation */
                    @keyframes bounceIcon {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-5px); }
                    }
                    .icon-bounce { animation: bounceIcon 1.5s ease-in-out infinite; }

                    /* Withdraw amount button */
                    .amount-btn.selected {
                        border-color: #FE2C55 !important;
                        background-color: rgba(254, 44, 85, 0.1) !important;
                    }
                    .amount-btn:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    }
                `}
            </style>
            <Routes>
                <Route path="/" element={renderScreen()} />
                <Route path="/desbloqueio" element={<UnlockScreen totalEarnings={totalEarnings} />} />
                <Route path="/checkout" element={<CheckoutScreen totalEarnings={totalEarnings} />} />
            </Routes>
            <NotificationPopup notification={notification} />
        </div>
    );
};

const AppWithRouter = () => {
    return (
        <Router>
            <App />
        </Router>
    );
};

export default AppWithRouter;
