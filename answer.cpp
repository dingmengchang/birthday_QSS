#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

/**
 * 题目分析：
 * 给定一个包含 n 个整数的数组和 k 次操作机会。
 * 每次操作可以将数组中的任意一个元素加 1。
 * 目标：在最多进行 k 次操作后，使得数组的中位数最大。
 * 
 * 中位数定义：排序后第 floor((n+1)/2) 个元素（1-indexed）。
 * 对于 0-indexed 数组，中位数下标为 n/2。
 */

bool check(long long x, int n, int k, const vector<int>& a) {
    long long operations_needed = 0;
    int mid = n / 2;
    
    // 为了让中位数至少为 x，我们需要将从 mid 开始到最后的所有小于 x 的元素都提升到 x
    for (int i = mid; i < n; ++i) {
        if (x > a[i]) {
            operations_needed += (x - a[i]);
        }
        // 如果需要的操作数已经超过 k，提前返回
        if (operations_needed > k) return false;
    }
    
    return operations_needed <= k;
}

int main() {
    int n;
    long long k;
    if (!(cin >> n >> k)) return 0;
    
    vector<int> a(n);
    for (int i = 0; i < n; ++i) {
        cin >> a[i];
    }
    
    // 首先对数组进行排序
    sort(a.begin(), a.end());
    
    // 二分搜索最大可能的中位数
    long long left = a[n / 2]; // 当前中位数
    long long right = 2000000000; // 可能的最大值 (10^9 + 10^9)
    long long ans = left;
    
    while (left <= right) {
        long long mid = left + (right - left) / 2;
        if (check(mid, n, k, a)) {
            ans = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    cout << ans << endl;
    
    return 0;
}
