


import React, { useState } from 'react';
import { Music, Heart, Star, Package } from 'lucide-react';
import './App.css'
export default function JuanitoCodeMusic() {
  const [gameState, setGameState] = useState({
    level: 1,
    hp: 100,
    points: 0,
    inventory: [],
    currentChallenge: null
  });
  
  const [message, setMessage] = useState('');
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);

  const challenges = {
    1: {
      title: "El Bosque de las Notas",
      story: "Encuentras 7 árboles mágicos, cada uno con una nota musical: Do, Re, Mi, Fa, Sol, La, Si. Un elfo te pregunta: '¿Cuál es la primera nota de la escala?'",
      concept: "Notas musicales básicas",
      question: "Escribe la primera nota (en español)",
      correctAnswer: "do",
      hint: "La escala comienza con Do, Re, Mi...",
      explanation: "¡Correcto! Las 7 notas musicales son: Do, Re, Mi, Fa, Sol, La, Si. Estas forman la escala diatónica mayor, la base de la música occidental.",
      reward: { points: 10, item: "🎵 flauta" }
    },
    2: {
      title: "El Puente del Ritmo",
      story: "Un tambor gigante bloquea el camino. Debes golpearlo 4 veces para cruzar. En música, esto se llama un compás de 4/4 (cuatro tiempos).",
      concept: "Compás y tiempo",
      question: "¿Cuántos tiempos tiene un compás de 4/4? (escribe el número)",
      correctAnswer: "4",
      hint: "4/4 significa 4 tiempos por compás",
      explanation: "¡Excelente! El compás de 4/4 es el más común en música. Tiene 4 tiempos: 1-2-3-4. Por eso muchas canciones se cuentan así.",
      reward: { points: 15, item: "🥁 tambor" }
    },
    3: {
      title: "La Cueva de los Intervalos",
      story: "Dentro de la cueva hay dos cristales que suenan. Uno suena como 'Do' y el otro como 'Mi'. La distancia entre ellos se llama 'tercera' porque hay 3 notas: Do-Re-Mi.",
      concept: "Intervalos musicales",
      question: "¿Cuántas notas hay entre Do y Mi? (incluye Do y Mi)",
      correctAnswer: "3",
      hint: "Cuenta: Do (1), Re (2), Mi (3)",
      explanation: "¡Perfecto! Un intervalo de tercera tiene 3 notas. Los intervalos son las distancias entre notas: segunda (2), tercera (3), cuarta (4), etc.",
      reward: { points: 20, item: "💎 cristal" }
    },
    4: {
      title: "El Castillo de los Acordes",
      story: "Llegas al castillo final. El rey te dice: 'Un acorde mayor tiene 3 notas: la fundamental, la tercera y la quinta. Por ejemplo, Do-Mi-Sol.'",
      concept: "Acordes básicos",
      question: "¿Cuántas notas tiene un acorde mayor? (escribe el número)",
      correctAnswer: "3",
      hint: "El rey mencionó: fundamental, tercera y quinta",
      explanation: "¡Increíble! Un acorde es la combinación de 3 o más notas sonando juntas. Un acorde mayor tiene la 1ª, 3ª y 5ª nota de la escala (ejemplo: Do-Mi-Sol).",
      reward: { points: 25, item: "👑 corona" }
    },
    5: {
      title: "El Templo de la Melodía",
      story: "En el templo sagrado, un coro canta. Te preguntan: '¿Sabes cuántas notas musicales existen en total?' Recuerda: Do, Re, Mi, Fa, Sol, La, Si.",
      concept: "Sistema musical completo",
      question: "¿Cuántas notas tiene la escala básica? (número)",
      correctAnswer: "7",
      hint: "Cuenta las notas que has aprendido desde el principio",
      explanation: "¡Magistral! Las 7 notas (Do-Re-Mi-Fa-Sol-La-Si) se repiten en diferentes octavas, creando toda la música que conocemos.",
      reward: { points: 30, item: "📜 partitura" }
    }
  };

  const playNote = (note) => {
    const frequencies = {
      'Do': 261.63,
      'Re': 293.66,
      'Mi': 329.63,
      'Fa': 349.23,
      'Sol': 392.00,
      'La': 440.00,
      'Si': 493.88
    };
    
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = frequencies[note];
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      console.log('Audio not supported');
    }
  };

  const checkAnswer = () => {
    const challenge = challenges[gameState.level];
    const answer = userInput.toLowerCase().trim();
    
    if (answer === challenge.correctAnswer.toLowerCase()) {
      setMessage(`🎵 ${challenge.explanation}`);
      
      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          points: prev.points + challenge.reward.points,
          inventory: [...prev.inventory, challenge.reward.item],
          level: prev.level + 1,
          currentChallenge: null
        }));
        setUserInput('');
        setShowHint(false);
        setMessage('');
      }, 3500);
    } else {
      setMessage('❌ Respuesta incorrecta. Intenta de nuevo o pide una pista.');
      setGameState(prev => ({ ...prev, hp: Math.max(0, prev.hp - 10) }));
    }
  };

  const startChallenge = () => {
    if (gameState.level <= 5) {
      setGameState(prev => ({ ...prev, currentChallenge: gameState.level }));
      setMessage('');
      setShowHint(false);
      setUserInput('');
    }
  };

  const handleShowHint = () => {
    if (!showHint) {
      setGameState(prev => ({ ...prev, hp: Math.max(0, prev.hp - 5) }));
    }
    setShowHint(true);
  };

  const currentChallenge = gameState.currentChallenge ? challenges[gameState.currentChallenge] : null;

  if (gameState.level > 5) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-8">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 max-w-2xl text-center border-2 border-yellow-300">
          <div className="text-8xl mb-6">🎼</div>
          <h1 className="text-5xl font-bold text-yellow-200 mb-4">¡Victoria Musical!</h1>
          <p className="text-2xl text-white mb-6">Has completado JuanitoCode Music</p>
          <div className="bg-white/20 rounded-xl p-6 mb-6">
            <p className="text-xl text-white mb-4">Conceptos Aprendidos:</p>
            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="text-green-200">🎵 Notas musicales</div>
              <div className="text-green-200">🥁 Compás y ritmo</div>
              <div className="text-green-200">📏 Intervalos</div>
              <div className="text-green-200">🎹 Acordes</div>
              <div className="text-green-200 col-span-2">🎼 Sistema musical</div>
            </div>
          </div>
          <p className="text-xl text-yellow-100 mb-6">Puntaje Final: {gameState.points} 🌟</p>
          <div className="flex gap-3 justify-center flex-wrap">
            {['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].map(note => (
              <button
                key={note}
                onClick={() => playNote(note)}
                className="bg-white text-purple-600 px-4 py-3 rounded-lg font-bold hover:bg-yellow-200 transition-all"
              >
                {note}
              </button>
            ))}
          </div>
          <p className="text-sm text-white/80 mt-3">Toca las notas para celebrar 🎉</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-4 mb-4 border border-white/20">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Music className="text-yellow-300" size={32} />
            <h1 className="text-2xl font-bold text-white">JuanitoCode Music</h1>
          </div>
          <div className="flex gap-6 text-white">
            <div className="flex items-center gap-2">
              <Heart className="text-red-300" size={20} />
              <span className="font-bold">{gameState.hp}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="text-yellow-300" size={20} />
              <span className="font-bold">{gameState.points}</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="text-blue-300" size={20} />
              <span className="font-bold">{gameState.inventory.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {!currentChallenge ? (
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎸</div>
              <h2 className="text-3xl font-bold text-white mb-4">Nivel {gameState.level} de 5</h2>
              <p className="text-xl text-gray-100 mb-6">
                Bienvenido a tu aventura musical. Cada desafío te enseñará un concepto fundamental de la música.
              </p>
            </div>
            
            <button
              onClick={startChallenge}
              className="w-full bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all transform hover:scale-105 shadow-lg"
            >
              🎵 Comenzar Desafío {gameState.level}
            </button>

            {gameState.inventory.length > 0 && (
              <div className="mt-8 bg-white/5 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-3">🎒 Tu Inventario Musical:</h3>
                <div className="flex gap-3 flex-wrap">
                  {gameState.inventory.map((item, idx) => (
                    <span key={idx} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">🎼</div>
                <h2 className="text-2xl font-bold text-white">{currentChallenge.title}</h2>
              </div>
              <div className="bg-orange-400/30 border border-orange-300 rounded-lg p-4 mb-4">
                <p className="text-sm text-orange-100 font-semibold">🎓 Concepto: {currentChallenge.concept}</p>
              </div>
              <p className="text-lg text-gray-100 leading-relaxed mb-6">
                {currentChallenge.story}
              </p>
            </div>

            <div className="bg-white/5 rounded-lg p-6 mb-6">
              <label className="block text-white font-bold mb-3 text-lg">
                ❓ {currentChallenge.question}
              </label>
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                className="w-full bg-white/10 border-2 border-pink-400 rounded-lg px-4 py-3 text-white text-lg focus:outline-none focus:border-pink-300 placeholder-white/50"
                placeholder="Escribe tu respuesta..."
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={checkAnswer}
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg"
              >
                ✓ Verificar Respuesta
              </button>
              <button
                onClick={handleShowHint}
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg"
              >
                💡 Pista (-5 HP)
              </button>
            </div>

            {showHint && (
              <div className="mt-4 bg-yellow-400/20 border border-yellow-300 rounded-lg p-4">
                <p className="text-yellow-50">{currentChallenge.hint}</p>
              </div>
            )}

            {message && (
              <div className={`mt-6 rounded-lg p-4 ${message.includes('🎵') ? 'bg-green-400/20 border border-green-300' : 'bg-red-400/20 border border-red-300'}`}>
                <p className="text-white whitespace-pre-line font-medium">{message}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {!currentChallenge && gameState.level > 1 && (
        <div className="max-w-4xl mx-auto mt-4 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <p className="text-white text-center mb-3 font-semibold">🎹 Piano de práctica (click para escuchar)</p>
          <div className="flex gap-2 justify-center flex-wrap">
            {['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].map(note => (
              <button
                key={note}
                onClick={() => playNote(note)}
                className="bg-white hover:bg-yellow-200 text-purple-700 px-4 py-6 rounded font-bold transition-all transform hover:scale-105 shadow-lg"
              >
                {note}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

