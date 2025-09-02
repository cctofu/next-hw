import { BOARD_LENGTH } from "../constants/constants";
import { Board } from "./types";

export const getBlankBoard = (): Board => {
    const board: Board = [];
    for (let i = 0; i < BOARD_LENGTH; ++i) {
        const row: (0 | 1)[] = [];
        for (let j = 0; j < BOARD_LENGTH; ++j) {
            row.push(0);
        }
        board.push(row);
    }
    return board;
};

export const boardToString = (board: Board): string => {
    return board.map((row) => row.join("")).join("");
};

export const stringToBoard = (str: string): Board => {
    if (str.length !== BOARD_LENGTH * BOARD_LENGTH) {
        throw new Error("Invalid parameter");
    }

    const board: Board = [];
    for (let i = 0; i < BOARD_LENGTH; ++i) {
        const row: (0 | 1)[] = [];
        for (let j = 0; j < BOARD_LENGTH; ++j) {
            const val = parseInt(str[i * BOARD_LENGTH + j], 10);
            if (val !== 0 && val !== 1) {
                return getBlankBoard();
            }

            row.push(val);
        }
        board.push(row);
    }
    return board;
};

export const stepBoard = (board: Board): Board => {
    const newBoard: Board = [];
    /**
     * @todo [Step 1] 请在下面两条注释之间的区域填写你的代码完成该游戏的核心逻辑
     * @note 你可以使用命令 yarn test step 来运行我们编写的单元测试与我们提供的参考实现对拍
     */
    for(let i = 0; i < BOARD_LENGTH; i++){
        newBoard.push([]);
        for(let j = 0; j < BOARD_LENGTH; j++){
            //定义变量
            let alive = 0;
            //上下左右
            const LEFT = (j - 1 + BOARD_LENGTH) % BOARD_LENGTH;
            const RIGHT = (j + 1) % BOARD_LENGTH;
            const UP = (i - 1 + BOARD_LENGTH) % BOARD_LENGTH;
            const DOWN = (i + 1) % BOARD_LENGTH;
            //定义
            let checkL = [
                [UP, LEFT], [UP,j], [UP, RIGHT],
                [i, LEFT], [i, RIGHT],
                [DOWN, LEFT], [DOWN, j], [DOWN, RIGHT]
            ];
            //检查一个格子的领边8个格子
            checkL.forEach((check) => {
                if (board[check[0]][check[1]] === 1) {
                    ++alive;
                }
            });
            //根据当前状态判断后续状态
            if((board[i][j] == 0 && alive == 3) || (board[i][j] == 1 && (alive == 2 || alive == 3))){
                newBoard[i].push(1);
            }
            else{
                newBoard[i].push(0);
            }
        }
    }
    return newBoard;
};

export const flipCell = (board: Board, i: number, j: number): Board => {
    /**
     * @todo [Step 3] 请在下面两条注释之间的区域填写你的代码完成切换细胞状态的任务
     * @note 你可以使用命令 yarn test flip 来运行我们编写的单元测试以检验自己的实现
     */
    const newBoard: Board = [];
    const i_value = i;
    const j_value = j;
    for(let i = 0; i < BOARD_LENGTH; i++){
        newBoard.push([]);
        for(let j = 0; j < BOARD_LENGTH; j++){
            if(i == i_value && j == j_value){
                if(board[i][j] == 1){
                    newBoard[i].push(0);
                }
                else{
                    newBoard[i].push(1);
                }
            }
            else {
                newBoard[i].push(board[i][j]);
            }
        }
    }
    return newBoard;
    /**
     * @note 该 return 语句是为了在填入缺失代码前也不至于触发 ESLint Error
     */
    throw new Error("This line should be unreachable.");
    return board;
};

export const badFlipCell = (board: Board, i: number, j: number): Board => {
    board[i][j] = board[i][j] === 0 ? 1 : 0;
    return board;
};
