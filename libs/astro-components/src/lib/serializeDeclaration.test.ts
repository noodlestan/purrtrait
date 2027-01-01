import type {
	ConstantDeclaration,
	FunctionDeclaration,
	InterfaceDeclaration,
	TypeExpressionDeclaration,
} from '@purrception/lang-ts';
import { createCodeRendererOptions, createCodeSerializer } from '@purrtrait/code-renderer';
import { PurrceptionLanguageId, tsCodeLayout } from '@purrtrait/lang-ts';
import { describe, expect, it } from 'vitest';

import { serializeDeclaration } from './index';

const makeFunctionDeclarationFixture = (): FunctionDeclaration => {
	return {
		at: 'fixture.ts#joinPath',
		lang: PurrceptionLanguageId,
		name: 'joinPath',
		private: false,
		kind: 'function',
		node: {
			kind: 'function',
			description: 'Joins two path segments.',
			params: [{ name: 'left', type: { kind: 'primitive', primitive: 'string' } }],
			returns: { type: { kind: 'primitive', primitive: 'string' } },
		},
	};
};

const makeTypeDeclarationFixture = (): TypeExpressionDeclaration => {
	return {
		at: 'fixture.ts#UserProps',
		lang: PurrceptionLanguageId,
		name: 'UserProps',
		private: false,
		kind: 'type',
		node: {
			kind: 'object',
			members: {
				name: { type: { kind: 'primitive', primitive: 'string' } },
				author: { type: { kind: 'ref', ref: 'UserRef' } },
			},
		},
	};
};

const makeConstantDeclarationFixture = (): ConstantDeclaration => {
	return {
		at: 'fixture.ts#BLOCK_TYPES',
		lang: PurrceptionLanguageId,
		name: 'BLOCK_TYPES',
		private: false,
		kind: 'constant',
		node: {
			description: 'Block node types known to the parser.',
			type: {
				kind: 'ref',
				ref: 'Set',
				params: [{ kind: 'primitive', primitive: 'string' }],
			},
		},
	};
};

const makeInterfaceDeclarationFixture = (): InterfaceDeclaration => {
	return {
		at: 'fixture.ts#Person',
		lang: PurrceptionLanguageId,
		name: 'Person',
		private: false,
		kind: 'interface',
		node: {
			description: 'A person record.',
			members: {
				name: { type: { kind: 'primitive', primitive: 'string' } },
				age: { optional: true, type: { kind: 'primitive', primitive: 'number' } },
			},
		},
	};
};

const makeGenericInterfaceDeclarationFixture = (): InterfaceDeclaration => {
	return {
		at: 'fixture.ts#Child',
		lang: PurrceptionLanguageId,
		name: 'Child',
		private: false,
		kind: 'interface',
		node: {
			generic: [
				{ name: 'T', constraint: { kind: 'primitive', primitive: 'string' } },
				{ name: 'U', constraint: { kind: 'ref', ref: 'T' } },
			],
			heritage: [
				{ kind: 'ref', ref: 'Base' },
				{ kind: 'ref', ref: 'Other' },
			],
			members: {
				value: { type: { kind: 'ref', ref: 'U' } },
			},
		},
	};
};

const makeGenericTypeDeclarationFixture = (): TypeExpressionDeclaration => {
	return {
		at: 'fixture.ts#Box',
		lang: PurrceptionLanguageId,
		name: 'Box',
		private: false,
		kind: 'type',
		node: {
			kind: 'object',
			generic: [
				{ name: 'T', constraint: { kind: 'primitive', primitive: 'string' } },
				{ name: 'U', constraint: { kind: 'ref', ref: 'T' } },
			],
			members: {
				value: { type: { kind: 'ref', ref: 'U' } },
			},
		},
	};
};

describe('serializeDeclaration', () => {
	it('FOR a function declaration it serializes the function signature', () => {
		const declaration = makeFunctionDeclarationFixture();

		const code = serializeDeclaration(declaration);

		expect(code).toContain('function');
		expect(code).toContain('joinPath');
	});

	it('FOR a type declaration it serializes the object type', () => {
		const declaration = makeTypeDeclarationFixture();

		const code = serializeDeclaration(declaration);

		expect(code).toContain('UserProps');
		expect(code).toContain('{');
		expect(code).toContain('}');
	});

	it('FOR a constant declaration it serializes the signature without an initializer', () => {
		const declaration = makeConstantDeclarationFixture();

		const code = serializeDeclaration(declaration);

		expect(code).toBe('const BLOCK_TYPES: Set<string>');
	});

	it('WHEN options are provided it honours the columns and context values', () => {
		const declaration = makeTypeDeclarationFixture();

		const code = serializeDeclaration(declaration, { columns: 40, context: { base: 'docs' } });

		expect(code).toContain('UserProps');
	});

	it('FOR an interface declaration it serializes the interface body with spacing', () => {
		const declaration = makeInterfaceDeclarationFixture();

		const code = serializeDeclaration(declaration);

		expect(code).toBe('interface Person { name: string; age?: number; }');
	});

	it('FOR a generic interface declaration it serializes generics and heritage', () => {
		const declaration = makeGenericInterfaceDeclarationFixture();

		const code = serializeDeclaration(declaration);

		expect(code).toBe(
			'interface Child<T extends string, U extends T> extends Base, Other { value: U; }',
		);
	});

	it('WHEN linkers are enabled it does not link own generic parameters', () => {
		const rendererOptions = createCodeRendererOptions({
			langs: [tsCodeLayout],
			linker: (_context, value) => `https://docs.example/${value}`,
		});
		const serializer = createCodeSerializer(rendererOptions, { columns: 120 });
		const declaration = makeGenericInterfaceDeclarationFixture();

		const output = serializer.serialize(PurrceptionLanguageId, declaration);

		expect(output.code).toContain(
			'interface Child<T extends string, U extends T> extends Base, Other',
		);
		expect(output.symbols.has('T')).toBe(false);
		expect(output.symbols.has('U')).toBe(false);
		expect(output.symbols.get('Base')).toBe('https://docs.example/Base');
		expect(output.symbols.get('Other')).toBe('https://docs.example/Other');
	});

	it('WHEN linkers are enabled it does not link own generic parameters in type aliases', () => {
		const rendererOptions = createCodeRendererOptions({
			langs: [tsCodeLayout],
			linker: (_context, value) => `https://docs.example/${value}`,
		});
		const serializer = createCodeSerializer(rendererOptions, { columns: 120 });
		const declaration = makeGenericTypeDeclarationFixture();

		const output = serializer.serialize(PurrceptionLanguageId, declaration);

		expect(output.code).toContain('type Box<T extends string, U extends T>');
		expect(output.symbols.has('T')).toBe(false);
		expect(output.symbols.has('U')).toBe(false);
	});
});
