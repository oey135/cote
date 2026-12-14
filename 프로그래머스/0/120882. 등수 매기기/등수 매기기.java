class Solution {
    public int[] solution(int[][] score) {
        int[] answer = new int[score.length];
        float[] mean = new float[score.length];
        for(int i=0; i<score.length; i++) {
            mean[i] = (float)(score[i][0] + score[i][1])/2;
            System.out.println(mean[i]);
        }
        for(int i=0; i<mean.length; i++) {
            answer[i] = score.length;
            for(int j=0; j<mean.length; j++) {
                if(i != j && mean[i] >= mean[j]) {
                    answer[i]--;
                }
            }
        }
        return answer;
    }
}