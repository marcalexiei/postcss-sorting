import scss from 'postcss-scss';

groupTest([
	{
		syntax: scss,
		options: { order: ['declarations', 'rules'], 'sort-between-barriers': true },
		cases: [
			{
				description: 'order: variable',
				fixture: 'a { b {} $x: 1px; i {} top: $x; }',
				expected: 'a { b {} $x: 1px; top: $x; i {} }',
			},
			{
				description: 'order: @if and @else',
				fixture: 'a { b {} @if $c { $x: 1px; } @else { $x: 2px; } i {} top: $x; }',
				expected: 'a { b {} @if $c { $x: 1px; } @else { $x: 2px; } top: $x; i {} }',
			},
			{
				description: 'order: @each',
				fixture: 'a { b {} @each $i in $l { .#{$i} {} } color: red; }',
				expected: 'a { b {} @each $i in $l { .#{$i} {} } color: red; }',
			},
			{
				description: 'order: @content',
				fixture: '@mixin m { b {} @content; color: red; }',
				expected: '@mixin m { b {} @content; color: red; }',
			},
			{
				description: 'order: @include with a block',
				fixture: 'a { b {} @include m { i {} color: red; } top: 0; }',
				expected: 'a { b {} @include m { color: red; i {} } top: 0; }',
			},
			{
				description: 'order: @media',
				fixture: 'a { b {} @media print { color: blue; } color: red; }',
				expected: 'a { b {} @media print { color: blue; } color: red; }',
			},
			{
				description: 'order: property with interpolation',
				fixture: 'a { b {} margin-#{$side}: 1px; color: red; }',
				expected: 'a { b {} margin-#{$side}: 1px; color: red; }',
			},
			{
				description: 'order: comments next to a barrier',
				fixture: `
					a {
						b {} /* b */
						/* top */
						top: 0; /* top */
						/* $x */
						$x: 1px; /* $x */
						i {}
						// color
						color: red;
						/* last */
					}
				`,
				expected: `
					a {
						/* top */
						top: 0; /* top */
						b {} /* b */
						/* $x */
						$x: 1px; /* $x */
						// color
						color: red;
						i {}
						/* last */
					}
				`,
			},
		],
	},
	{
		syntax: scss,
		options: { 'properties-order': ['top', 'color', 'width'], 'sort-between-barriers': true },
		cases: [
			{
				description: 'properties-order: variable',
				fixture: 'a { color: red; $x: 1px; width: 1px; top: $x; }',
				expected: 'a { color: red; $x: 1px; top: $x; width: 1px; }',
			},
			{
				description: 'properties-order: @if',
				fixture: 'a { $x: 1px; color: red; @if $c { $x: 2px; } top: $x; }',
				expected: 'a { $x: 1px; color: red; @if $c { $x: 2px; } top: $x; }',
			},
			{
				description: 'properties-order: @each',
				fixture: 'a { color: red; @each $i in $l { .#{$i} {} } top: 0; }',
				expected: 'a { color: red; @each $i in $l { .#{$i} {} } top: 0; }',
			},
			{
				description: 'properties-order: @content',
				fixture: '@mixin m { color: red; @content; top: 0; }',
				expected: '@mixin m { color: red; @content; top: 0; }',
			},
			{
				description: 'properties-order: @include with a block',
				fixture: 'a { color: red; @include m { width: 1px; top: 0; } top: 0; }',
				expected: 'a { color: red; @include m { top: 0; width: 1px; } top: 0; }',
			},
			{
				description: 'properties-order: @media',
				fixture: 'a { color: red; @media print { color: blue; } top: 0; }',
				expected: 'a { color: red; @media print { color: blue; } top: 0; }',
			},
			{
				description: 'properties-order: property with interpolation',
				fixture: 'a { color: red; margin-#{$side}: 1px; top: 0; }',
				expected: 'a { color: red; margin-#{$side}: 1px; top: 0; }',
			},
			{
				description: 'properties-order: comments next to a barrier',
				fixture: `
					a {
						/* width */
						width: 1px; /* width */
						/* color */
						color: red; /* color */
						/* $x */
						$x: 1px; /* $x */
						// width
						width: 2px;
						top: $x; // top
						/* last */
					}
				`,
				expected: `
					a {
						/* color */
						color: red; /* color */
						/* width */
						width: 1px; /* width */
						/* $x */
						$x: 1px; /* $x */
						top: $x; // top
						// width
						width: 2px;
						/* last */
					}
				`,
			},
		],
	},
	{
		syntax: scss,
		options: { 'properties-order': 'alphabetical', 'sort-between-barriers': true },
		cases: [
			{
				description: 'properties-order: alphabetical',
				fixture: 'a { width: 1px; color: red; $x: 1px; top: $x; border: 0; }',
				expected: 'a { color: red; width: 1px; $x: 1px; border: 0; top: $x; }',
			},
		],
	},
	{
		syntax: scss,
		options: {
			order: ['declarations', 'rules'],
			'properties-order': ['top', 'color'],
			'sort-between-barriers': true,
		},
		cases: [
			{
				description: 'order and properties-order',
				fixture: 'a { b {} color: red; top: 0; $x: 1px; i {} color: red; top: $x; }',
				expected: 'a { top: 0; color: red; b {} $x: 1px; top: $x; color: red; i {} }',
			},
		],
	},
	{
		syntax: scss,
		options: { order: ['rules', 'declarations'], 'sort-between-barriers': true },
		cases: [
			{
				description: 'order: adds a missing semicolon',
				fixture: 'a { $x: 1px; color: red; b {} }',
				expected: 'a { $x: 1px; b {} color: red; }',
			},
		],
	},
]);
