/* 
The useCallback Hook is used to memoize a callback function.
Memoizing a function means caching the result of a function
so that it does not need to be recalculated.

The useCallback function only re-executes when
one of its dependencies changes value.

This allows us to isolate resource intensive functions
so that they will not automatically run on every render.

The useCallback and useMemo Hooks are similar:
- useMemo returns a memoized value.
- useCallback returns a memoized function.
Learn more about useMemo in the useMemo chapter.
*/

/* 
Syntax
The useCallback Hook accepts two arguments.

```useCallback(callback, dependencies)```
callback: The function that you want to memoize.

dependencies: An array of dependencies for the callback function.
The memoized callback will only change if one of these dependencies has changed.

*/