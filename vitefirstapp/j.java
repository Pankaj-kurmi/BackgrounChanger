class question{
    public static void main(String[] args) {
        int nums[]= {1,2,3,4,5};
        solve(nums);
    }
    public static void solve(int[]nums){
        int n=  nums.length;
        int ans = 0;
        if (n==1) {
            ans = nums[0];
            System.out.println(ans);
        }
        int arr[] = new int[n-1];
        int i=0;
        while (i!=n-1) {
            arr[i] = (nums[i] + nums[i+1])%10;
            ans = arr[i];
        }
        i++;
    }
}