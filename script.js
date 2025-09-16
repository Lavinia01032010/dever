function parte(){

    var html = "";
     html += "<img src='namorado.gif'></img>";
     html += "<p>Você chegou em casa e viu seu namorado.. mas espera, você não tem namorado! Você quer eliminar o inimigo ou fingir que nada está acontecendo?</p>";
     html += '<div class="linha">'
     html += '<button onclick="parte2()" style="width: 50%;">Eliminar</button>';
     html += '<button onclick="parte3()" style="width: 50%;">Fingir</button>';
     html += '</div>'

    $( "body" ).append( html );

}

function parte2(){

    var html = "";
     html += "<img src='janela.gif'></img>";
     html += "<p>Você o eliminou.. o que fazer agora?</p>";
     html += '<div class="linha">'
     html += '<button onclick="parte5()" style="width: 50%;">Fugir para outro país</button>';
     html += '<button onclick="parte6()" style="width: 50%;">Limpar tudo e continuar vivendo normalmente</button>';
     html += '</div>'

    $( "body" ).append( html );

}

function parte6(){

    var html = "";
     html += "<img src='peixinho.gif'></img>";
     html += "<p>Você não tem coração.</p>";
     html += '<div class="linha">'
     html += '</div>'

    $( "body" ).append( html );

}


function parte3(){

    var html = "";
     html += "<img src='fugindo.gif'></img>";
     html += "<p>Poxa vida, o impostor te matou e fugiu!</p>";
     html += '<div class="linha">'
     html += '<button onclick="parte4()" style="width: 50%;">:(</button>';
     html += '<button onclick="parte4()" style="width: 50%;">:0</button>';
     html += '</div>'

    $( "body" ).append( html );

}

function parte4(){

    var html = "";
     html += "<img src='namoradotriste.gif'></img>";
     html += "<p>O impostor agora irá recomeçar uma vida sem você.. agora quem será a próxima vítima?</p>";
     html += '<div class="linha">'

     html += '</div>'

    $( "body" ).append( html );

}

function parte5(){

    var html = "";
     html += "<img src='fuga.gif'></img>";
     html += "<p>Você fugiu, seu covarde. Você só esqueceu de pegar dinheiro.. agora você irá viver para sempre com fome e sangue em suas mãos. Todos merecem amor.</p>";
     html += '<div class="linha">'

     html += '</div>'

    $( "body" ).append( html );

}

function parte10(){

    var html = "";
    html += "<img src='bar2.jpg'></img>";
    html += "<p>Você chegou no bar e refletiu sobre a vida.. será que é esse o futuro que você queria? seus planos eram realmente se render ao capitalismo? você sabe que não queria isso.."
   html += '<div class="linha">'
 html += '<button onclick="parte11()" style="width: 50%;">Continuar dando dinheiro para milionários</button>';
     html += '<button onclick="parte12()" style="width: 50%;">Ser feliz</button>';
     html += '</div>'

    $( "body" ).append( html );


}

    function parte12(){

    var html = "";
    html += "<img src='violao.gif'></img>";
    html += "<p>Agora você é livre!</p>"
   html += '<div class="linha">'
     html += '</div>'

    $( "body" ).append( html );


}

function parte11(){

    var html = "";
    html += "<img src='metro2.webp'></img>";
    html += "<p>Você foi para casa.</p>"
   html += '<div class="linha">'
     html += '</div>'

    $( "body" ).append( html );


}











