import type { ConstantDeclaration } from '@purrception/lang-ts';
import type { CodeLayoutNode } from '@purrtrait/code-renderer';

import type { LangTsLayoutContext } from '../../../private';
import { identifierToken, keywordToken, spaceToken, symbolToken } from '../layout';
import { layoutExpression } from '../layoutExpression';

export function layoutConstantDeclaration(
	context: LangTsLayoutContext,
	declaration: ConstantDeclaration,
): CodeLayoutNode[] {
	const { name, node } = declaration;

	return [
		keywordToken('const'),
		spaceToken(),
		identifierToken(name),
		symbolToken(':'),
		spaceToken(),
		...layoutExpression(context, node.type),
	];
}
