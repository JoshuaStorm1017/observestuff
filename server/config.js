export const APP_CONFIG = {
  "slug": "observestuff",
  "name": "ObserveStuff",
  "description": "Self-hosted observability control with monitors, services, incidents, SLOs, alerts, dashboards, analytics, audit history, and open exports.",
  "port": 4171,
  "dataEnv": "OBSERVESTUFF_DATA",
  "dataFile": "observestuff.json",
  "primaryCollection": "monitors",
  "primaryLabel": "Monitor",
  "displayDateField": "updatedAt",
  "theme": {
    "accent": "#2563eb",
    "accentDark": "#1d4ed8",
    "highlight": "#0f766e",
    "danger": "#dc2626"
  },
  "workspaceFields": [
    {
      "name": "organizationName",
      "label": "Organization",
      "type": "text",
      "required": true
    },
    {
      "name": "incidentPolicy",
      "label": "Incident policy",
      "type": "textarea",
      "required": true
    },
    {
      "name": "reviewCadence",
      "label": "Review cadence",
      "type": "text",
      "required": true
    },
    {
      "name": "environments",
      "label": "Environments",
      "type": "tags",
      "required": true
    },
    {
      "name": "responders",
      "label": "Responders",
      "type": "tags",
      "required": true
    }
  ],
  "collections": [
    {
      "key": "monitors",
      "label": "Monitors",
      "navLabel": "Monitors",
      "singular": "Monitor",
      "prefix": "mon",
      "description": "Monitor definitions with service, metric, threshold, window, severity, owner, and state.",
      "displayField": "title",
      "defaultSort": "updatedAt:desc",
      "filters": [
        "status",
        "severity",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Monitor",
          "type": "text",
          "required": true
        },
        {
          "name": "serviceId",
          "label": "Service",
          "type": "relation",
          "collection": "services",
          "required": true
        },
        {
          "name": "metric",
          "label": "Metric",
          "type": "text",
          "required": true
        },
        {
          "name": "condition",
          "label": "Condition",
          "type": "select",
          "options": [
            "Above threshold",
            "Below threshold",
            "No data",
            "Anomaly",
            "Composite"
          ],
          "required": true
        },
        {
          "name": "threshold",
          "label": "Threshold",
          "type": "number",
          "required": true
        },
        {
          "name": "window",
          "label": "Window",
          "type": "select",
          "options": [
            "5 minutes",
            "15 minutes",
            "1 hour",
            "24 hours"
          ],
          "required": true
        },
        {
          "name": "severity",
          "label": "Severity",
          "type": "select",
          "options": [
            "Low",
            "Medium",
            "High",
            "Critical"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Draft",
            "Active",
            "Muted",
            "Firing",
            "Resolved",
            "Retired"
          ],
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "services",
      "label": "Services",
      "navLabel": "Services",
      "singular": "Service",
      "prefix": "svc",
      "description": "Service ownership records with tier, region, runbook, status, and notes.",
      "displayField": "title",
      "defaultSort": "title:asc",
      "filters": [
        "status",
        "tier",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Service",
          "type": "text",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "tier",
          "label": "Tier",
          "type": "select",
          "options": [
            "Tier 0",
            "Tier 1",
            "Tier 2",
            "Tier 3"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Healthy",
            "At risk",
            "Degraded",
            "Retired"
          ],
          "required": true
        },
        {
          "name": "region",
          "label": "Region",
          "type": "select",
          "options": [
            "US",
            "EU",
            "Global",
            "Edge"
          ],
          "required": true
        },
        {
          "name": "runbookUri",
          "label": "Runbook URI",
          "type": "url"
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "incidents",
      "label": "Incidents",
      "navLabel": "Incidents",
      "singular": "Incident",
      "prefix": "inc",
      "description": "Incident records with service, severity, status, commander, impact, and summary.",
      "displayField": "title",
      "defaultSort": "startedAt:desc",
      "filters": [
        "status",
        "severity",
        "commander"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Incident",
          "type": "text",
          "required": true
        },
        {
          "name": "serviceId",
          "label": "Service",
          "type": "relation",
          "collection": "services",
          "required": true
        },
        {
          "name": "severity",
          "label": "Severity",
          "type": "select",
          "options": [
            "SEV1",
            "SEV2",
            "SEV3",
            "SEV4"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Investigating",
            "Identified",
            "Monitoring",
            "Resolved",
            "Closed"
          ],
          "required": true
        },
        {
          "name": "startedAt",
          "label": "Started",
          "type": "date",
          "required": true
        },
        {
          "name": "commander",
          "label": "Commander",
          "type": "text",
          "required": true
        },
        {
          "name": "customerImpact",
          "label": "Customer impact",
          "type": "textarea",
          "required": true
        },
        {
          "name": "summary",
          "label": "Summary",
          "type": "textarea",
          "required": true
        }
      ]
    },
    {
      "key": "slos",
      "label": "SLOs",
      "navLabel": "SLOs",
      "singular": "SLO",
      "prefix": "slo",
      "description": "Service-level objectives with target, window, burn rate, status, owner, and notes.",
      "displayField": "title",
      "defaultSort": "title:asc",
      "filters": [
        "status",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "SLO",
          "type": "text",
          "required": true
        },
        {
          "name": "serviceId",
          "label": "Service",
          "type": "relation",
          "collection": "services",
          "required": true
        },
        {
          "name": "objective",
          "label": "Objective percent",
          "type": "number",
          "required": true
        },
        {
          "name": "window",
          "label": "Window",
          "type": "select",
          "options": [
            "7 days",
            "30 days",
            "90 days"
          ],
          "required": true
        },
        {
          "name": "burnRate",
          "label": "Burn rate",
          "type": "number",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Healthy",
            "Burning",
            "Exhausted",
            "Paused"
          ],
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "alerts",
      "label": "Alerts",
      "navLabel": "Alerts",
      "singular": "Alert",
      "prefix": "alt",
      "description": "Alert decisions with monitor linkage, status, assignee, escalation, and notes.",
      "displayField": "title",
      "defaultSort": "triggeredAt:desc",
      "filters": [
        "status",
        "assignee",
        "escalation"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Alert",
          "type": "text",
          "required": true
        },
        {
          "name": "monitorId",
          "label": "Monitor",
          "type": "relation",
          "collection": "monitors",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Open",
            "Acknowledged",
            "Muted",
            "Resolved"
          ],
          "required": true
        },
        {
          "name": "triggeredAt",
          "label": "Triggered",
          "type": "date",
          "required": true
        },
        {
          "name": "assignee",
          "label": "Assignee",
          "type": "text",
          "required": true
        },
        {
          "name": "escalation",
          "label": "Escalation",
          "type": "select",
          "options": [
            "None",
            "Team",
            "Incident",
            "Executive"
          ],
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "dashboards",
      "label": "Dashboards",
      "navLabel": "Dashboards",
      "singular": "Dashboard",
      "prefix": "dash",
      "description": "Dashboard inventory with service, owner, refresh cadence, status, panels, and notes.",
      "displayField": "title",
      "defaultSort": "title:asc",
      "filters": [
        "status",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Dashboard",
          "type": "text",
          "required": true
        },
        {
          "name": "serviceId",
          "label": "Service",
          "type": "relation",
          "collection": "services",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Live",
            "Draft",
            "Needs review",
            "Archived"
          ],
          "required": true
        },
        {
          "name": "refreshCadence",
          "label": "Refresh cadence",
          "type": "text",
          "required": true
        },
        {
          "name": "panels",
          "label": "Panels",
          "type": "tags",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    }
  ],
  "metrics": [
    {
      "key": "activeMonitors",
      "label": "Active monitors",
      "type": "countWhere",
      "collection": "monitors",
      "where": {
        "status": "Active"
      },
      "helper": "Monitors watching production"
    },
    {
      "key": "openIncidents",
      "label": "Open incidents",
      "type": "countWhere",
      "collection": "incidents",
      "where": {
        "status": {
          "not": "Resolved"
        }
      },
      "helper": "Incidents not resolved"
    },
    {
      "key": "burnRate",
      "label": "Error budget burn",
      "type": "sum",
      "collection": "slos",
      "field": "burnRate",
      "helper": "Combined burn rate"
    },
    {
      "key": "mutedAlerts",
      "label": "Muted alerts",
      "type": "countWhere",
      "collection": "alerts",
      "where": {
        "status": "Muted"
      },
      "helper": "Alerts currently muted"
    }
  ],
  "actions": [
    {
      "key": "advanceMonitor",
      "label": "Advance monitor",
      "collection": "monitors",
      "type": "nextOption",
      "field": "status",
      "activity": "advanced monitor state"
    },
    {
      "key": "resolveIncident",
      "label": "Resolve incident",
      "collection": "incidents",
      "type": "set",
      "field": "status",
      "activity": "resolved incident",
      "value": "Resolved"
    },
    {
      "key": "acknowledgeAlert",
      "label": "Acknowledge alert",
      "collection": "alerts",
      "type": "set",
      "field": "status",
      "activity": "acknowledged alert",
      "value": "Acknowledged"
    }
  ],
  "seeds": {
    "workspace": {
      "id": "workspace_observestuff",
      "organizationName": "Harbor Reliability",
      "incidentPolicy": "Every monitor, alert, incident, SLO, and dashboard must have an owner, service link, review trail, and exportable operational record.",
      "reviewCadence": "Daily firing alert review and weekly SLO burn review",
      "environments": [
        "Production",
        "Staging",
        "Edge"
      ],
      "responders": [
        "Alex Baker",
        "Nora Reyes",
        "Lee Chen"
      ],
      "updatedAt": "2026-06-21T09:00:00.000Z"
    },
    "session": {
      "userId": "usr_local",
      "userName": "Local Reliability Admin",
      "role": "admin"
    },
    "services": [
      {
        "id": "svc_checkout",
        "title": "Checkout API",
        "owner": "Alex Baker",
        "tier": "Tier 0",
        "status": "At risk",
        "region": "Global",
        "runbookUri": "/runbooks/checkout-api.md",
        "notes": "Revenue-critical service with elevated latency.",
        "archivedAt": null,
        "createdAt": "2026-06-15T10:00:00.000Z",
        "updatedAt": "2026-06-21T09:00:00.000Z"
      },
      {
        "id": "svc_search",
        "title": "Search Worker",
        "owner": "Nora Reyes",
        "tier": "Tier 1",
        "status": "Healthy",
        "region": "US",
        "runbookUri": "/runbooks/search-worker.md",
        "notes": "Indexes catalog and documentation events.",
        "archivedAt": null,
        "createdAt": "2026-06-15T11:00:00.000Z",
        "updatedAt": "2026-06-20T11:00:00.000Z"
      },
      {
        "id": "svc_billing",
        "title": "Billing Jobs",
        "owner": "Lee Chen",
        "tier": "Tier 1",
        "status": "Degraded",
        "region": "US",
        "runbookUri": "/runbooks/billing-jobs.md",
        "notes": "Retry backlog after invoice export issue.",
        "archivedAt": null,
        "createdAt": "2026-06-15T12:00:00.000Z",
        "updatedAt": "2026-06-21T08:00:00.000Z"
      }
    ],
    "monitors": [
      {
        "id": "mon_checkout_latency",
        "title": "Checkout p95 latency",
        "serviceId": "svc_checkout",
        "metric": "checkout.request.p95",
        "condition": "Above threshold",
        "threshold": 850,
        "window": "15 minutes",
        "severity": "Critical",
        "status": "Firing",
        "owner": "Alex Baker",
        "notes": "Page on sustained latency above 850ms.",
        "archivedAt": null,
        "createdAt": "2026-06-16T10:00:00.000Z",
        "updatedAt": "2026-06-21T09:30:00.000Z"
      },
      {
        "id": "mon_search_no_data",
        "title": "Search worker no data",
        "serviceId": "svc_search",
        "metric": "search.worker.events",
        "condition": "No data",
        "threshold": 0,
        "window": "15 minutes",
        "severity": "High",
        "status": "Active",
        "owner": "Nora Reyes",
        "notes": "Detect indexing silence before customer impact.",
        "archivedAt": null,
        "createdAt": "2026-06-16T11:00:00.000Z",
        "updatedAt": "2026-06-20T11:00:00.000Z"
      },
      {
        "id": "mon_billing_failures",
        "title": "Billing retry failures",
        "serviceId": "svc_billing",
        "metric": "billing.retry.failures",
        "condition": "Above threshold",
        "threshold": 25,
        "window": "1 hour",
        "severity": "High",
        "status": "Muted",
        "owner": "Lee Chen",
        "notes": "Muted during controlled replay with manual watch.",
        "archivedAt": null,
        "createdAt": "2026-06-16T12:00:00.000Z",
        "updatedAt": "2026-06-21T08:30:00.000Z"
      }
    ],
    "incidents": [
      {
        "id": "inc_checkout_latency",
        "title": "Checkout latency spike",
        "serviceId": "svc_checkout",
        "severity": "SEV2",
        "status": "Monitoring",
        "startedAt": "2026-06-21",
        "commander": "Alex Baker",
        "customerImpact": "Checkout confirmation delayed for a subset of customers.",
        "summary": "Database pool saturation recovered after pool limit change.",
        "archivedAt": null,
        "createdAt": "2026-06-21T09:10:00.000Z",
        "updatedAt": "2026-06-21T10:00:00.000Z"
      },
      {
        "id": "inc_billing_exports",
        "title": "Billing export backlog",
        "serviceId": "svc_billing",
        "severity": "SEV3",
        "status": "Identified",
        "startedAt": "2026-06-20",
        "commander": "Lee Chen",
        "customerImpact": "Finance exports delayed for admin users.",
        "summary": "Retry worker is draining backlog after schema fix.",
        "archivedAt": null,
        "createdAt": "2026-06-20T08:00:00.000Z",
        "updatedAt": "2026-06-21T08:00:00.000Z"
      },
      {
        "id": "inc_search_cache",
        "title": "Search cache warmup",
        "serviceId": "svc_search",
        "severity": "SEV4",
        "status": "Resolved",
        "startedAt": "2026-06-18",
        "commander": "Nora Reyes",
        "customerImpact": "Short-lived slower search responses.",
        "summary": "Cache warmup completed after deploy.",
        "archivedAt": null,
        "createdAt": "2026-06-18T08:00:00.000Z",
        "updatedAt": "2026-06-18T11:00:00.000Z"
      }
    ],
    "slos": [
      {
        "id": "slo_checkout",
        "title": "Checkout availability",
        "serviceId": "svc_checkout",
        "objective": 99.95,
        "window": "30 days",
        "burnRate": 2.6,
        "status": "Burning",
        "owner": "Alex Baker",
        "notes": "Latency incident consuming budget faster than target.",
        "archivedAt": null,
        "createdAt": "2026-06-17T10:00:00.000Z",
        "updatedAt": "2026-06-21T09:00:00.000Z"
      },
      {
        "id": "slo_search",
        "title": "Search freshness",
        "serviceId": "svc_search",
        "objective": 99.5,
        "window": "30 days",
        "burnRate": 0.4,
        "status": "Healthy",
        "owner": "Nora Reyes",
        "notes": "Freshness within target after crawl tuning.",
        "archivedAt": null,
        "createdAt": "2026-06-17T11:00:00.000Z",
        "updatedAt": "2026-06-20T11:00:00.000Z"
      },
      {
        "id": "slo_billing",
        "title": "Billing job completion",
        "serviceId": "svc_billing",
        "objective": 99.9,
        "window": "7 days",
        "burnRate": 1.7,
        "status": "Burning",
        "owner": "Lee Chen",
        "notes": "Backlog impacts job completion target.",
        "archivedAt": null,
        "createdAt": "2026-06-17T12:00:00.000Z",
        "updatedAt": "2026-06-21T08:00:00.000Z"
      }
    ],
    "alerts": [
      {
        "id": "alt_checkout_latency",
        "title": "Checkout p95 above 850ms",
        "monitorId": "mon_checkout_latency",
        "status": "Open",
        "triggeredAt": "2026-06-21",
        "assignee": "Alex Baker",
        "escalation": "Incident",
        "notes": "Linked to SEV2 incident.",
        "archivedAt": null,
        "createdAt": "2026-06-21T09:15:00.000Z",
        "updatedAt": "2026-06-21T09:30:00.000Z"
      },
      {
        "id": "alt_billing_retry",
        "title": "Billing retries above 25",
        "monitorId": "mon_billing_failures",
        "status": "Muted",
        "triggeredAt": "2026-06-20",
        "assignee": "Lee Chen",
        "escalation": "Team",
        "notes": "Muted during replay window.",
        "archivedAt": null,
        "createdAt": "2026-06-20T08:15:00.000Z",
        "updatedAt": "2026-06-21T08:00:00.000Z"
      },
      {
        "id": "alt_search_events",
        "title": "Search event stream healthy",
        "monitorId": "mon_search_no_data",
        "status": "Resolved",
        "triggeredAt": "2026-06-18",
        "assignee": "Nora Reyes",
        "escalation": "None",
        "notes": "Recovered after queue restart.",
        "archivedAt": null,
        "createdAt": "2026-06-18T08:15:00.000Z",
        "updatedAt": "2026-06-18T09:00:00.000Z"
      }
    ],
    "dashboards": [
      {
        "id": "dash_checkout",
        "title": "Checkout reliability board",
        "serviceId": "svc_checkout",
        "owner": "Alex Baker",
        "status": "Live",
        "refreshCadence": "5 minutes",
        "panels": [
          "latency",
          "errors",
          "traffic",
          "deploys"
        ],
        "notes": "Primary executive incident board.",
        "archivedAt": null,
        "createdAt": "2026-06-18T10:00:00.000Z",
        "updatedAt": "2026-06-21T09:00:00.000Z"
      },
      {
        "id": "dash_search",
        "title": "Search freshness board",
        "serviceId": "svc_search",
        "owner": "Nora Reyes",
        "status": "Live",
        "refreshCadence": "15 minutes",
        "panels": [
          "freshness",
          "queue",
          "crawl errors"
        ],
        "notes": "Used by search operations review.",
        "archivedAt": null,
        "createdAt": "2026-06-18T11:00:00.000Z",
        "updatedAt": "2026-06-20T11:00:00.000Z"
      },
      {
        "id": "dash_billing",
        "title": "Billing job board",
        "serviceId": "svc_billing",
        "owner": "Lee Chen",
        "status": "Needs review",
        "refreshCadence": "15 minutes",
        "panels": [
          "job completion",
          "retries",
          "exports"
        ],
        "notes": "Needs panel cleanup after schema migration.",
        "archivedAt": null,
        "createdAt": "2026-06-18T12:00:00.000Z",
        "updatedAt": "2026-06-21T08:00:00.000Z"
      }
    ],
    "activity": [
      {
        "id": "act_observe_1",
        "actor": "Local Reliability Admin",
        "action": "advanced monitor state",
        "entityType": "monitors",
        "entityId": "mon_checkout_latency",
        "metadata": {
          "Monitor": "Checkout p95 latency"
        },
        "createdAt": "2026-06-21T09:30:00.000Z"
      },
      {
        "id": "act_observe_2",
        "actor": "Local Reliability Admin",
        "action": "resolved incident",
        "entityType": "incidents",
        "entityId": "inc_search_cache",
        "metadata": {
          "Incident": "Search cache warmup"
        },
        "createdAt": "2026-06-18T11:00:00.000Z"
      }
    ]
  }
};
