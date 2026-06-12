import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { systemStatusDescription } from './resources/system-status';

export class MastercardMdes implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Mastercard Mdes',
                name: 'N8nDevMastercardMdes',
                icon: { light: 'file:./mastercard-mdes.svg', dark: 'file:./mastercard-mdes.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API enables issuer partners to resolve consumer payment account queries.',
                defaults: { name: 'Mastercard Mdes' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevMastercardMdesApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "System Status",
					"value": "System Status",
					"description": ""
				}
			],
			"default": ""
		},
		...systemStatusDescription
                ],
        };
}
