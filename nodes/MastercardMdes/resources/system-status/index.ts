import type { INodeProperties } from 'n8n-workflow';

export const systemStatusDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"System Status"
					]
				}
			},
			"options": [
				{
					"name": "GET Systemstatus",
					"value": "GET Systemstatus",
					"action": "GET Systemstatus",
					"description": "Returns the overall system status of the Mastercard Digital Enablement Service.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/systemstatus"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /systemstatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"System Status"
					],
					"operation": [
						"GET Systemstatus"
					]
				}
			}
		},
];
