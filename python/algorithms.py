"""Versi Python dari algoritma ImMusic."""

def merge_sort(a, key=lambda x: x):          # divide and conquer, O(n log n)
    if len(a) < 2:
        return list(a)
    mid = len(a) // 2
    left, right = merge_sort(a[:mid], key), merge_sort(a[mid:], key)
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if key(left[i]) <= key(right[j]):
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]

def insertion_sort(a, key=lambda x: x):      # decrease by one, O(n^2)
    a = list(a)
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0 and key(a[j]) > key(x):
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = x
    return a

def binary_search(a, target):                # decrease by half, O(log n)
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
