# Programming Fundamentals

## Python data model and core types
Python names refer to objects. Assignment binds a name to an object; it does not copy the object. Mutable objects such as lists, dictionaries and sets can be changed in place, while immutable objects such as integers, strings and tuples cannot. This distinction matters when values are passed to functions or shared between variables.

A list is an ordered, mutable sequence. A tuple is ordered and immutable. A set stores unique hashable values and is useful for membership tests. A dictionary maps hashable keys to values and is useful for lookup by key. Average-case membership and lookup in hash tables are O(1), while worst-case behavior can degrade with collisions.

## Functions, scope and exceptions
Functions should have a clear contract: inputs, outputs, side effects and failure behavior. Prefer returning values over changing global state. Use exceptions for exceptional conditions and validate external input at system boundaries. A `try` block should be narrow enough that unrelated errors are not accidentally swallowed.

Python uses local, enclosing, global and built-in scope resolution. Mutable default arguments are evaluated once when the function is defined, so use `None` when a fresh list or dictionary is needed for each call.

## Object-oriented programming
Encapsulation groups data and behavior behind a stable interface. Inheritance models an “is-a” relationship but can create tight coupling when overused. Composition builds behavior by combining objects and is often easier to change. Polymorphism allows different objects to satisfy the same interface.

A class should represent a coherent concept. Keep responsibilities focused, avoid exposing mutable internal state unnecessarily, and prefer dependency injection when a class depends on external services.

## Data structures
Arrays and Python lists support O(1) indexed access; inserting or deleting near the beginning is O(n). A linked list supports O(1) insertion when the node is already known but O(n) search and indexing. A stack is last-in, first-out; a queue is first-in, first-out. A hash map supports average O(1) lookup, insertion and deletion. A heap supports O(1) access to the minimum or maximum and O(log n) insertion/removal.

A tree represents hierarchical relationships. A binary search tree has average O(log n) operations when balanced, but can degrade to O(n) when skewed. A graph models arbitrary relationships and can be represented with adjacency lists or matrices.

## Algorithmic complexity
Big-O describes how resource use grows with input size, typically focusing on an upper bound. O(1) is constant, O(log n) logarithmic, O(n) linear, O(n log n) common for efficient comparison sorting, and O(n²) quadratic. Analyze time and space separately.

For nested loops, do not automatically assume O(n²): inspect how loop bounds change. A binary search halves the remaining search space each iteration and runs in O(log n) time on sorted data. Merge sort runs in O(n log n) time and uses additional memory. Quicksort has average O(n log n) time but worst-case O(n²).

## Testing and debugging
Unit tests validate small units in isolation. Integration tests validate interactions between components. End-to-end tests validate complete user workflows. Include normal cases, boundary cases and invalid input. A useful bug report includes the expected result, actual result, reproduction steps and relevant logs.

When debugging, reproduce the issue, reduce it to the smallest failing case, inspect assumptions and add a regression test before changing unrelated code.
