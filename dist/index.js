/** @license Apache-2.0 */

'use strict';

/**
* Append elements to a one-dimensional input ndarray by circularly repeating existing elements and write the results to a one-dimensional output ndarray.
*
* @module @stdlib/blas-ext-base-ndarray-gright-pad-circular
*
* @example
* var vector = require( '@stdlib/ndarray-vector-ctor' );
* var scalar2ndarray = require( '@stdlib/ndarray-from-scalar' );
* var grightPadCircular = require( '@stdlib/blas-ext-base-ndarray-gright-pad-circular' );
*
* var x = vector( [ 1.0, 2.0, 3.0, 4.0 ], 'generic' );
* var y = vector( [ 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 ], 'generic' );
*
* var k = scalar2ndarray( 6, {
*     'dtype': 'generic'
* });
*
* var z = grightPadCircular( [ x, y, k ] );
* // returns <ndarray>[ 1.0, 2.0, 3.0, 4.0, 1.0, 2.0, 3.0, 4.0, 1.0, 2.0 ]
*
* var bool = ( z === y );
* // returns true
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
