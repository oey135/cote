
function solution(board) {
    let answer = 0;
    let danger = 
        Array.from(new Array(board.length), () => new Array(board[0].length)
                   .fill(0));
    const ni = [-1,-1,-1,0,1,1,1,0];
    const nj = [-1,0,1,1,1,0,-1,-1];
    
    for(let i=0; i<board.length; i++) {
        for(let j=0; j<board[0].length; j++) {
            if(board[i][j] === 1) {
                danger[i][j] = 1;
                for(let k=0; k<ni.length; k++) {
                    let nx = i + ni[k];
                    let ny = j + nj[k];
                    if(
                        nx > -1 && nx < danger.length &&
                        ny > -1 && ny < danger[0].length
                    ) {
                        danger[nx][ny] = 1;
                    }
                } 
            }
        }
    }
    console.log(danger);
    for(let i=0; i<danger.length; i++) {
        for(let j=0; j<danger[0].length; j++) {
            if(danger[i][j] === 0) {
                answer++;
            }
        }
    }
    return answer;
}