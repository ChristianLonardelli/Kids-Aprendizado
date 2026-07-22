const animais = {
    elefante:{
        emoji:"🐘",
        titulo:"Elefante",
        som:"audio/elefante.mp3",
        curiosidades:[
            "É o maior animal terrestre.",
            "Sua tromba possui mais de 40 mil músculos.",
            "Consegue reconhecer amigos por muitos anos.",
            "Usa lama como protetor solar."
        ]
    },
    girafa:{
        emoji:"🦒",
        titulo:"Girafa",
        som:"audio/girafa.mp3",
        curiosidades:[
            "É o animal mais alto do planeta.",
            "Sua língua mede cerca de 50 centímetros.",
            "Consegue correr até 60 km/h.",
            "Dorme apenas algumas horas por dia."
        ]
    },
    cachorro:{
        emoji:"🐶",
        titulo:"Cachorro",
        som:"audio/cachorro.mp3",
        curiosidades:[
            "É considerado o melhor amigo do homem.",
            "Seu olfato é extremamente poderoso.",
            "Consegue aprender centenas de palavras.",
            "Abana o rabo quando está feliz."
        ]
    },
    borboleta:{
        emoji:"🦋",
        titulo:"Borboleta",
        som:"audio/borboleta.mp3",
        curiosidades:[
            "Nasce como lagarta.",
            "Passa por metamorfose.",
            "Existem milhares de espécies.",
            "Ajuda na polinização das flores."
        ]
    }
};

const cards = document.querySelectorAll(".animal-card");
const modal = document.querySelector(".modal");
const fechar = document.querySelector(".close");
const emoji = document.getElementById("animalEmoji");
const titulo = document.getElementById("animalTitle");
const lista = document.getElementById("animalFacts");
const somAnimal = document.getElementById("animalSound");
const musica = document.getElementById("backgroundMusic");
const btnMusica = document.getElementById("musicButton");
const btnSom = document.getElementById("soundButton");

let musicaLigada = false;
btnMusica.addEventListener("click", () => {
    try {
        if(!musicaLigada){
            musica.play().catch(() => {});
            musica.volume = 0.25;
            btnMusica.innerHTML = "🔈 Música";
            musicaLigada = true;
        }else{
            musica.pause();
            btnMusica.innerHTML = "🔊 Música";
            musicaLigada = false;
        }
    }catch(e){}
});

cards.forEach(card => {
    card.addEventListener("click", () => {
        const animal = animais[card.dataset.animal];
        emoji.innerHTML = animal.emoji;
        titulo.innerHTML = animal.titulo;
        lista.innerHTML = "";
        animal.curiosidades.forEach(item => lista.innerHTML += `<li>${item}</li>`);
        
        btnSom.onclick = () => {
            somAnimal.src = animal.som;
            somAnimal.currentTime = 0;
            somAnimal.play().catch(() => alert("Áudio não disponível no momento"));
        };
        
        modal.style.display = "flex";
    });
});

fechar.addEventListener("click", () => {
    modal.style.display = "none";
    somAnimal.pause();
});
window.addEventListener("click", (e) => {
    if(e.target === modal){
        modal.style.display = "none";
        somAnimal.pause();
    }
});

const numeros = document.querySelectorAll(".numbers h2");
const observerNumeros = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const numero = entry.target;
        const texto = numero.innerText;
        const valorFinal = parseInt(texto.replace(/\D/g, ""));
        const sufixo = texto.replace(/[0-9]/g, "");
        let atual = 0;
        const incremento = Math.max(1, Math.ceil(valorFinal / 80));
        const animar = () => {
            atual += incremento;
            if (atual >= valorFinal) {
                numero.innerText = valorFinal + sufixo;
                return;
            }
            numero.innerText = atual + sufixo;
            requestAnimationFrame(animar);
        };
        animar();
        observerNumeros.unobserve(numero);
    });
}, { threshold: 0.5 });
numeros.forEach(numero => observerNumeros.observe(numero));

const revelar = document.querySelectorAll(".hero,.animal-card,.about,.numbers div,footer");
revelar.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = ".8s ease";
});
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
    });
}, { threshold: 0.15 });
revelar.forEach(el => observer.observe(el));

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateY = ((x / rect.width) - .5) * 18;
        const rotateX = ((y / rect.height) - .5) * -18;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
});

document.querySelectorAll(".emoji").forEach((emoji) => {
    let tempo = Math.random() * 1000;
    setInterval(() => { emoji.style.transform = `translateY(${Math.sin(tempo) * 6}px)`; tempo += 0.08; }, 16);
});

window.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 100;
    const y = (window.innerHeight / 2 - e.clientY) / 100;
    document.querySelector(".background").style.transform = `translate(${x}px, ${y}px)`;
});

console.log("%c🌿 Mundo dos Bichos carregado com sucesso!","font-size:18px;color:#43A047;font-weight:bold;");