import type { DashboardDocument } from '../domain/dashboard'
import type { GridRect } from '../domain/grid'
import type { WidgetInstance } from '../domain/widget'
import { dummyDefinition } from '../widgets/dummy/definition'

function dummyWidget(id: string, title: string, color: string, rect: GridRect): WidgetInstance {
  return { id, type: dummyDefinition.type, rect, config: { title, color } }
}

export const sampleDashboard: DashboardDocument = {
  schemaVersion: 1,
  desktop: {
    pages: [
      {
        id: '619a9a6b-7ef9-473b-a304-f435df8ea4fc',
        name: 'Desktop page',
        widgets: [
          dummyWidget('e6757f45-4ecf-44d3-b846-ff06188537a6', 'A', '#e2ecfb', { x: 0, y: 0, w: 4, h: 2 }),
          dummyWidget('de4751d0-51d3-4ad7-9716-30016e62dc5a', 'B', '#e0f2e9', { x: 4, y: 0, w: 4, h: 2 }),
          dummyWidget('e767faa7-10b9-4848-bf20-b1c9c8276d82', 'C', '#f6e6db', { x: 8, y: 0, w: 4, h: 4 }),
          dummyWidget('6f95106a-4ab3-444e-95ae-ddf331891d87', 'D', '#ede6f5', { x: 0, y: 2, w: 2, h: 2 }),
          dummyWidget('4fd5a19a-4771-43e9-8f9e-4997b0bc8fc6', 'E', '#faefcb', { x: 2, y: 2, w: 4, h: 3 }),
          dummyWidget('07e384fa-b76a-4af1-a4a3-c2fd3bf64902', 'F', '#dceff2', { x: 6, y: 2, w: 2, h: 2 }),
        ],
      },
    ],
  },
  mobile: {
    pages: [
      {
        id: '8b98b12b-815b-4afd-a0c8-ebd3523fcf02',
        name: 'Mobile page',
        widgets: [
          dummyWidget('34860e5f-bd63-49df-8caa-3eafe3249bc1', 'A', '#e2ecfb', { x: 0, y: 0, w: 2, h: 2 }),
          dummyWidget('44cbd19d-5267-4fcf-8021-393da4b0b8c2', 'B', '#e0f2e9', { x: 2, y: 0, w: 2, h: 2 }),
          dummyWidget('d1e315cb-7271-4995-a677-7848f89a1425', 'C', '#f6e6db', { x: 0, y: 2, w: 4, h: 2 }),
          dummyWidget('5e3ee992-b799-424c-b6da-e511f785c5a4', 'D', '#ede6f5', { x: 0, y: 4, w: 2, h: 3 }),
          dummyWidget('bed38b07-e9d3-445c-847e-e7fc72124ac7', 'E', '#faefcb', { x: 2, y: 4, w: 2, h: 2 }),
        ],
      },
    ],
  },
}
