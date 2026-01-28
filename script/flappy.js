const tela = document.querySelector('[wm-flappy]');
let click = false;
let puloTimeout = 0;
let pontos = 0;

//criar o player
const player = document.createElement('div');
player.classList.add("player");
player.innerHTML=  "<img src='img/passaro.png'>";
player.style.top = "200px";
run_game = true
//obstaculo base;
const obstaculo = document.createElement('div');
obstaculo.classList.add("obstaculo");
obstaculo.innerHTML=  "<div class='obstaculo-topo' ob-colide ></div><div class='obstaculo-base' ob-colide ></div>";

const gameOver = document.createElement('div');
gameOver.classList.add("game-over");
gameOver.innerHTML = "<h1>FIM DE JOGO</h1><h2>Jogar novamente?</h2><button onclick=resetarJogo()>confirmar</button>"

tela.appendChild(player);

//execução principal do jogo------------------------------------------------------
function loop(){
    update();
    requestAnimationFrame(loop);
   }

function update(){
    if (run_game){
        playerGravity();
        gerateObstacles();
        removeObstacles();
        moveObstacles();
        gameRules();
    }
}
//---------------------------------------------------------------------------------

function gameRules(){
    /*decidi criar uma função para fazer a contagem de puntuação e talvez outras
     coisa para não poluir muito update*/
    contarPontos();
    checkColision();

}

function checkColision(){
    const obstaculos = tela.querySelectorAll('[ob-colide]');
    obstaculos.forEach(obstaculo =>{
        const obstRect   = obstaculo.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();
        
        if(colisaoAABB(
            obstRect['x'], obstRect['y'], obstRect['width'], obstRect['height'],
            playerRect['x'], playerRect['y'], playerRect['width'], playerRect['height']
        ))
        {
            run_game = false;
            document.querySelector('.conteudo').appendChild(gameOver)
        }
        
    })
}

function colisaoAABB(ax, ay, aw, ah, bx, by, bw, bh){      
        const a = ax <= bx + bw &&
        ax + aw >= bx &&
        ay <= by + bh &&
        ay + ah >= by
        return a
}

function contarPontos(){
    //posição padrão x do player é 353
    const obstaculos = tela.querySelectorAll('.obstaculo');
    const contador = document.querySelector(".contador");
    obstaculos.forEach((obstaculo) => {
        const y = obstaculo.getBoundingClientRect()['x'];
        const width = obstaculo.getBoundingClientRect()['width'];
        const width_y = y + width;
        if (width_y == player.getBoundingClientRect()['x']){
            pontos++;
            contador.innerHTML = pontos;
        }

    });
}


function moveObstacles(){
    const obstaculos = tela.querySelectorAll('.obstaculo'); 
    obstaculos.forEach( (obstaculo) => {
        const obstaculoRight = parseInt(obstaculo.style.right.replace('px','')) || 0;
        obstaculo.style.right = (obstaculoRight + 2) + 'px';       
    });
}

function gerateObstacles(){
    if (checkCanCreateObstacle())
    {
        const new_obstacle = obstaculo.cloneNode(true);
        const randomHeight = Math.floor(Math.random() * ( -200 + 350 ) ) - 350;
        new_obstacle.style.right = "-170px";
        new_obstacle.style.transform = `translateY(${randomHeight}px)`;
        tela.appendChild(new_obstacle);
    }
}

function checkCanCreateObstacle(){
    const obstaculos = [... tela.querySelectorAll('.obstaculo')];
    const size_obstaculos = obstaculos.length;    
    if ( size_obstaculos == 0 ) return true;
    else if ( obstaculos[size_obstaculos - 1].style.right.replace('px', '') > 100 ) return true   
    else return false
}

function removeObstacles(){
    const obstaculos = tela.querySelectorAll('.obstaculo'); 
    obstaculos.forEach( (obstaculo) => {
        const obstaculoRight = obstaculo.style.right.replace('px','');
        if ( obstaculoRight > 800 ) tela.removeChild(obstaculo);
    });
}

function resetarJogo(){
    tela.querySelectorAll('.obstaculo').forEach(obstaculo => tela.removeChild(obstaculo));
    document.querySelector(".contador").innerHTML = 0;
    document.querySelector('.conteudo').removeChild(gameOver);
    player.style.top = '200px';
    pontos = 0; 
    click = false; 
    puloTimeout = 0;
    run_game = true;
}

function playerGravity(){
    //gravidade do player 
    if ( player.offsetTop < tela.getBoundingClientRect()["height"] - 10 && !click )
    {
        player.style.top = player.offsetTop + 1.5 + "px";
    }
    else if ( click )
    {
        player.style.top = player.offsetTop - 5 + 'px';
        puloTimeout++;
        if (puloTimeout > 10){
            click = false;
            puloTimeout = 0;
        }
    }
}

function getKeyBoard(event){ 
    if( event.key == "ArrowUp" ) click = true; 
}document.addEventListener('keydown', getKeyBoard);

 
loop();

