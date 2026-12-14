import random, unittest
from algorithms import merge_sort, insertion_sort, binary_search

class TestAlgorithms(unittest.TestCase):
    def test_sort(self):
        for n in range(30):
            a = [random.randint(0, 9) for _ in range(n)]
            self.assertEqual(merge_sort(a), sorted(a))
            self.assertEqual(insertion_sort(a), sorted(a))

    def test_search(self):
        self.assertEqual(binary_search([1, 3, 5], 5), 2)
        self.assertEqual(binary_search([1, 3, 5], 4), -1)
        self.assertEqual(binary_search([], 1), -1)

if __name__ == "__main__":
    unittest.main()
