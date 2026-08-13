const botoes = document.queryselectorAll(button)

botoes .foreach(function (botao){
let curtiu = false;
botao.addEventlistener(¨click¨, botaoclicado)
function botaoclicado(){
    let texto = botao.queryselector(¨span¨)
    if(curtiu === false){
        texto.textContent++;
        curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false; 
            }
            }
            })
