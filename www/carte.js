/* Le Pèlerin — la carte des vies (page annexe). Chargée à la demande. */
import * as THREE from 'three';
const LAND=[[[12.57,55.79],[12.54,55.66],[12.32,55.59],[12.24,55.54],[12.22,55.47],[12.39,55.39],[12.41,55.29],[12.09,55.19],[12.05,54.81],[11.86,54.77],[11.74,54.92],[11.66,55.19],[11.29,55.2],[11.17,55.33],[11.19,55.47],[11.13,55.54],[11.12,55.6],[11.01,55.64],[10.98,55.72],[11.32,55.75],[11.46,55.88],[11.48,55.94],[11.63,55.96],[11.69,55.91],[11.69,55.73],[11.82,55.7],[11.94,55.9],[11.87,55.97],[11.93,56],[12.58,56],[12.53,55.92]],[[10.64,55.61],[10.82,55.32],[10.78,55.27],[10.81,55.2],[10.78,55.13],[10.63,55.05],[10.44,55.05],[9.99,55.16],[9.86,55.36],[9.86,55.52],[10.29,55.61],[10.51,55.56]],[[3.14,39.79],[3.45,39.76],[3.46,39.7],[3.25,39.39],[3.16,39.33],[3.07,39.3],[2.8,39.39],[2.7,39.54],[2.63,39.56],[2.5,39.48],[2.4,39.54],[2.37,39.61],[2.78,39.85],[3.16,39.97],[3.2,39.96],[3.17,39.92],[3.2,39.89]],[[9.63,40.88],[9.8,40.5],[9.64,40.27],[9.71,40.02],[9.56,39.17],[9.49,39.14],[9.26,39.22],[9.15,39.2],[9.06,39.24],[9.02,39.04],[8.97,38.96],[8.88,38.91],[8.65,38.93],[8.42,39.21],[8.4,39.48],[8.45,39.56],[8.45,39.72],[8.54,39.73],[8.54,39.77],[8.55,39.84],[8.49,39.9],[8.41,39.92],[8.47,40.29],[8.41,40.35],[8.35,40.5],[8.19,40.65],[8.22,40.91],[8.36,40.85],[8.57,40.85],[8.82,40.95],[9.23,41.26],[9.28,41.2],[9.46,41.15],[9.61,41.02],[9.55,40.93]],[[9.48,42.81],[9.46,42.66],[9.53,42.55],[9.56,42.16],[9.4,41.93],[9.37,41.68],[9.19,41.39],[8.81,41.59],[8.89,41.7],[8.72,41.76],[8.76,41.87],[8.74,41.93],[8.62,41.93],[8.7,42.04],[8.7,42.1],[8.59,42.16],[8.57,42.22],[8.67,42.28],[8.57,42.36],[8.71,42.55],[9.05,42.66],[9.14,42.73],[9.32,42.71],[9.36,43.02],[9.46,42.98]],[[15,36.7],[14.78,36.71],[14.56,36.78],[14.37,36.97],[14.14,37.1],[13.91,37.1],[13.36,37.35],[13.17,37.48],[12.92,37.57],[12.64,37.59],[12.53,37.67],[12.44,37.82],[12.55,38.05],[12.6,38.09],[12.74,38.18],[12.85,38.06],[12.95,38.04],[13.16,38.19],[13.29,38.19],[13.79,37.98],[14.05,38.04],[14.29,38.02],[14.51,38.05],[14.79,38.17],[15,38.17]],[[-3.47,56],[-3.05,55.95],[-2.91,56],[-2.5,56],[-2.15,55.9],[-1.65,55.57],[-1.42,55.03],[-1.23,54.7],[-0.67,54.5],[-0.08,54.12],[-0.21,54.02],[0.12,53.61],[-0.07,53.64],[-0.27,53.74],[-0.66,53.72],[-0.29,53.69],[0.13,53.47],[0.27,53.34],[0.35,53.16],[0.05,52.91],[0.28,52.81],[0.38,52.83],[0.56,52.97],[1.27,52.92],[1.66,52.75],[1.74,52.58],[1.75,52.47],[1.59,52.12],[1.41,51.99],[1.23,51.97],[1.28,51.84],[1.1,51.79],[0.96,51.81],[0.75,51.73],[0.9,51.69],[0.93,51.65],[0.89,51.57],[0.42,51.47],[0.53,51.49],[0.69,51.39],[0.89,51.36],[1.42,51.36],[1.4,51.18],[1.05,51.05],[0.96,50.93],[0.77,50.93],[0.2,50.76],[-0.2,50.82],[-0.79,50.76],[-1.42,50.9],[-1.33,50.82],[-1.52,50.75],[-2.03,50.72],[-1.96,50.63],[-2.04,50.6],[-2.35,50.64],[-2.43,50.6],[-2.78,50.71],[-3,50.72],[-3.4,50.63],[-3.49,50.55],[-3.58,50.32],[-3.68,50.24],[-3.79,50.23],[-4.2,50.39],[-4.73,50.29],[-5.01,50.16],[-5.12,50.04],[-5.23,50.02],[-5.43,50.11],[-5.62,50.05],[-5.66,50.13],[-5.57,50.2],[-5.34,50.25],[-5.01,50.5],[-4.89,50.53],[-4.58,50.78],[-4.52,50.98],[-4.3,51.03],[-4.19,51.19],[-3.84,51.23],[-3.14,51.21],[-2.43,51.74],[-2.74,51.58],[-2.98,51.54],[-3.29,51.39],[-3.56,51.41],[-3.89,51.59],[-4.24,51.57],[-4.09,51.66],[-4.28,51.68],[-4.39,51.74],[-4.6,51.74],[-4.9,51.63],[-5.12,51.71],[-5.2,51.86],[-5.26,51.88],[-5.09,52],[-4.38,52.2],[-4.15,52.33],[-3.98,52.54],[-4.08,52.61],[-4.04,52.7],[-4.12,52.82],[-4.1,52.92],[-4.36,52.9],[-4.68,52.81],[-4.64,52.89],[-4.4,53.01],[-4.27,53.14],[-3.81,53.3],[-3.43,53.34],[-3.32,53.35],[-3.1,53.26],[-3.17,53.39],[-3.07,53.43],[-2.92,53.3],[-2.75,53.31],[-2.91,53.35],[-3.07,53.51],[-3.06,53.59],[-2.93,53.73],[-3.03,53.77],[-3.03,53.91],[-2.9,53.96],[-2.85,54.14],[-2.87,54.18],[-3.17,54.13],[-3.57,54.47],[-3.59,54.56],[-3.47,54.77],[-3.27,54.91],[-3.04,54.95],[-3.55,54.95],[-3.96,54.78],[-4.13,54.78],[-4.25,54.85],[-4.52,54.76],[-4.82,54.85],[-4.91,54.69],[-5.03,54.76],[-5.14,54.86],[-5.17,54.99],[-5.12,55.01],[-5.06,54.99],[-4.68,55.5],[-4.73,55.6],[-4.89,55.7],[-4.87,55.87],[-4.83,55.93],[-4.58,55.94],[-4.74,56],[-5.09,55.99],[-5.23,55.89],[-5.25,56],[-5.4,56],[-5.37,55.83],[-5.56,55.39],[-5.65,55.33],[-5.77,55.36],[-5.68,55.62],[-5.51,55.8],[-5.62,55.81],[-5.61,56]],[[-7.18,55.06],[-7.03,55.08],[-6.95,55.18],[-6.47,55.24],[-6.13,55.22],[-5.87,54.92],[-5.72,54.82],[-5.71,54.76],[-5.88,54.68],[-5.88,54.64],[-5.58,54.66],[-5.47,54.5],[-5.48,54.44],[-5.67,54.55],[-5.66,54.38],[-5.56,54.37],[-5.61,54.27],[-5.83,54.24],[-5.94,54.09],[-6.02,54.05],[-6.22,54.09],[-6.16,54.02],[-6.35,53.99],[-6.14,53.58],[-6.15,53.37],[-6.05,53.09],[-6.03,52.93],[-6.17,52.74],[-6.22,52.54],[-6.35,52.4],[-6.46,52.34],[-6.32,52.25],[-6.56,52.19],[-6.78,52.21],[-6.89,52.16],[-6.96,52.25],[-7,52.17],[-7.53,52.1],[-7.63,51.99],[-7.84,51.95],[-8.06,51.83],[-8.15,51.81],[-8.29,51.89],[-8.41,51.89],[-8.35,51.85],[-8.35,51.74],[-8.81,51.58],[-9.3,51.5],[-9.46,51.53],[-9.74,51.47],[-9.84,51.48],[-9.71,51.6],[-9.52,51.68],[-10.12,51.6],[-9.75,51.82],[-9.6,51.87],[-10.09,51.77],[-10.34,51.8],[-10.38,51.87],[-9.91,52.12],[-10.39,52.13],[-10.36,52.21],[-10.21,52.27],[-9.77,52.25],[-9.84,52.29],[-9.85,52.38],[-9.91,52.4],[-9.63,52.55],[-8.78,52.68],[-8.99,52.76],[-9.17,52.63],[-9.39,52.62],[-9.56,52.65],[-9.92,52.57],[-9.52,52.78],[-9.39,52.9],[-9.46,52.95],[-9.3,53.1],[-8.93,53.21],[-9.14,53.25],[-9.51,53.24],[-9.62,53.33],[-9.88,53.34],[-9.79,53.39],[-10.09,53.41],[-10.05,53.48],[-10.12,53.55],[-9.72,53.6],[-9.91,53.66],[-9.9,53.73],[-9.58,53.8],[-9.58,53.88],[-9.91,53.86],[-9.86,54.09],[-9.93,54.08],[-9.98,54.19],[-10.09,54.16],[-10.06,54.26],[-9.56,54.31],[-9.32,54.3],[-9.15,54.21],[-9,54.29],[-8.54,54.24],[-8.62,54.35],[-8.47,54.44],[-8.23,54.51],[-8.13,54.64],[-8.46,54.61],[-8.76,54.68],[-8.38,54.89],[-8.39,55.02],[-8.27,55.15],[-8,55.2],[-7.75,55.19],[-7.76,55.25],[-7.67,55.26],[-7.56,55.12],[-7.63,55.05],[-7.59,55.02],[-7.66,54.97],[-7.48,55.05],[-7.52,55.25],[-7.3,55.3],[-7.37,55.36],[-7.31,55.37],[-6.96,55.24],[-7.17,55.14],[-7.22,55.09]],[[15,56],[15,35.5],[-6.04,35.5],[-5.92,35.79],[-5.62,35.83],[-5.4,35.93],[-5.28,35.9],[-5.34,35.86],[-5.34,35.74],[-5.14,35.5],[-1.2,35.5],[-0.92,35.67],[-0.43,35.86],[-0.05,35.83],[0.05,35.9],[0.15,36.06],[0.31,36.16],[0.97,36.44],[1.26,36.52],[2.59,36.6],[2.97,36.78],[3.52,36.8],[3.78,36.9],[4.76,36.9],[5.29,36.65],[5.73,36.8],[6.06,36.86],[6.25,36.94],[6.33,37.05],[6.49,37.09],[6.58,37],[6.93,36.92],[7.24,36.97],[7.21,37.09],[7.43,37.06],[7.91,36.86],[8.82,37],[9.14,37.19],[9.69,37.34],[9.84,37.31],[9.78,37.21],[9.83,37.14],[9.89,37.18],[9.88,37.25],[10.09,37.25],[10.2,37.21],[10.19,37.03],[10.33,36.86],[10.29,36.78],[10.41,36.73],[10.52,36.79],[10.57,36.88],[10.77,36.93],[10.95,37.06],[11.05,37.07],[11.13,36.87],[10.97,36.74],[10.8,36.49],[10.52,36.32],[10.48,36.18],[10.59,35.89],[11,35.63],[11.02,35.5],[15,35.5],[15,44.59],[14.9,44.71],[14.91,44.97],[14.86,45.08],[14.55,45.3],[14.39,45.34],[14.31,45.34],[14.24,45.16],[13.97,44.84],[13.86,44.84],[13.63,45.11],[13.52,45.48],[13.78,45.63],[13.63,45.77],[13.47,45.71],[13.21,45.77],[13.03,45.64],[12.5,45.46],[12.43,45.47],[12.54,45.54],[12.49,45.55],[12.27,45.45],[12.22,45.24],[12.29,45.21],[12.39,45.04],[12.52,44.97],[12.47,44.85],[12.39,44.8],[12.28,44.83],[12.25,44.72],[12.31,44.43],[12.4,44.22],[12.69,43.99],[12.91,43.92],[13.56,43.57],[13.8,43.18],[14.01,42.69],[14.18,42.51],[14.54,42.24],[15,42],[15,40.21],[14.93,40.27],[14.99,40.38],[14.84,40.63],[14.77,40.67],[14.34,40.6],[14.46,40.73],[14.31,40.81],[14.05,40.81],[14.05,40.87],[13.86,41.13],[13.73,41.24],[13.25,41.29],[13.09,41.24],[13.04,41.27],[12.85,41.41],[12.63,41.47],[12.08,41.94],[11.81,42.08],[11.64,42.29],[11.3,42.42],[11.14,42.39],[11.1,42.42],[11.18,42.46],[11.17,42.53],[10.94,42.74],[10.8,42.8],[10.71,42.94],[10.51,42.97],[10.52,43.2],[10.45,43.37],[10.32,43.51],[10.25,43.85],[10.19,43.95],[9.73,44.1],[9.29,44.32],[8.76,44.42],[8.55,44.35],[8,43.88],[7.26,43.7],[6.72,43.37],[6.66,43.26],[6.57,43.2],[6.11,43.07],[5.81,43.1],[5.67,43.18],[5.41,43.23],[5.32,43.35],[5.07,43.37],[5.06,43.44],[4.71,43.37],[4.22,43.48],[4.05,43.59],[3.91,43.56],[3.79,43.46],[3.26,43.19],[3.05,42.91],[3.09,42.59],[3.31,42.29],[3.17,42.26],[3.15,42.16],[3.24,42.08],[3.25,41.94],[3,41.77],[2.31,41.47],[2.08,41.29],[1.03,41.06],[0.71,40.82],[0.89,40.72],[0.86,40.69],[0.6,40.61],[0.37,40.32],[-0.07,39.88],[-0.33,39.52],[-0.33,39.42],[-0.2,39.06],[-0.14,38.97],[-0.03,38.89],[0.16,38.82],[0.2,38.76],[-0.05,38.59],[-0.38,38.44],[-0.52,38.32],[-0.55,38.2],[-0.65,38.15],[-0.68,37.99],[-0.82,37.77],[-0.82,37.71],[-0.72,37.63],[-0.82,37.58],[-1.33,37.56],[-1.64,37.39],[-1.8,37.23],[-1.94,36.95],[-2.19,36.74],[-2.31,36.82],[-2.45,36.83],[-2.79,36.72],[-3.15,36.76],[-3.43,36.71],[-3.83,36.76],[-4.37,36.72],[-4.67,36.51],[-4.93,36.5],[-5.17,36.42],[-5.33,36.24],[-5.36,36.14],[-5.45,36.15],[-5.46,36.07],[-5.55,36.04],[-5.63,36.03],[-6.04,36.19],[-6.23,36.43],[-6.27,36.6],[-6.38,36.64],[-6.41,36.73],[-6.33,36.85],[-6.22,36.91],[-6.32,36.91],[-6.4,36.83],[-6.49,36.95],[-6.89,37.19],[-6.86,37.28],[-6.98,37.2],[-7.49,37.17],[-7.84,37.01],[-8.6,37.12],[-8.85,37.08],[-8.94,37.02],[-9,37.03],[-8.81,37.43],[-8.79,37.73],[-8.88,37.96],[-8.8,38.18],[-8.81,38.3],[-8.88,38.45],[-8.67,38.42],[-8.8,38.52],[-9.21,38.45],[-9.2,38.54],[-9.25,38.66],[-9.02,38.75],[-8.98,38.8],[-9,38.9],[-8.94,39],[-8.79,39.08],[-8.96,39.02],[-9.14,38.74],[-9.36,38.7],[-9.47,38.73],[-9.48,38.8],[-9.35,39.25],[-9.38,39.34],[-9.15,39.54],[-8.84,40.12],[-8.89,40.18],[-8.87,40.26],[-8.77,40.61],[-8.69,40.75],[-8.66,41.09],[-8.74,41.28],[-8.81,41.65],[-8.76,41.7],[-8.85,41.7],[-8.88,41.83],[-8.78,41.94],[-8.88,41.95],[-8.89,42.11],[-8.69,42.27],[-8.81,42.28],[-8.81,42.33],[-8.73,42.41],[-8.81,42.47],[-8.81,42.64],[-9.03,42.59],[-9.03,42.66],[-8.93,42.8],[-9.04,42.81],[-9.24,42.98],[-9.18,43.17],[-8.87,43.33],[-8.54,43.34],[-8.25,43.44],[-8.29,43.54],[-8.26,43.58],[-8,43.69],[-7.7,43.77],[-7.5,43.74],[-7.26,43.6],[-7.06,43.55],[-6.9,43.59],[-6.08,43.6],[-5.85,43.65],[-5.66,43.58],[-4.52,43.42],[-4.31,43.41],[-3.61,43.52],[-3.04,43.37],[-2.87,43.45],[-2.34,43.33],[-1.99,43.35],[-1.63,43.44],[-1.49,43.56],[-1.34,44.02],[-1.24,44.56],[-1.17,44.66],[-1.08,44.69],[-1.15,44.76],[-1.24,44.67],[-1.19,45.16],[-1.08,45.53],[-0.83,45.38],[-0.77,45.31],[-0.69,45.09],[-0.55,45],[-0.64,45.09],[-0.79,45.47],[-1.2,45.71],[-1.21,45.77],[-1.03,45.74],[-1.1,45.92],[-1.15,46.31],[-1.39,46.35],[-1.79,46.52],[-2.09,46.87],[-2.02,47.04],[-2.2,47.16],[-2.11,47.26],[-1.74,47.22],[-1.97,47.31],[-2.35,47.28],[-2.5,47.31],[-2.53,47.38],[-2.43,47.47],[-2.55,47.53],[-2.77,47.51],[-2.8,47.54],[-2.73,47.6],[-2.79,47.63],[-3.07,47.62],[-3.16,47.69],[-3.44,47.71],[-3.9,47.84],[-4.31,47.82],[-4.43,47.97],[-4.68,48.04],[-4.63,48.09],[-4.33,48.17],[-4.51,48.23],[-4.58,48.29],[-4.24,48.3],[-4.39,48.37],[-4.72,48.36],[-4.76,48.45],[-4.72,48.54],[-4.53,48.62],[-4.06,48.71],[-3.71,48.71],[-3.47,48.81],[-3.23,48.84],[-3,48.79],[-2.69,48.54],[-2.45,48.65],[-2.08,48.65],[-2,48.58],[-1.91,48.7],[-1.82,48.63],[-1.38,48.65],[-1.48,48.7],[-1.56,48.8],[-1.58,49.2],[-1.81,49.49],[-1.87,49.59],[-1.86,49.68],[-1.59,49.67],[-1.37,49.71],[-1.26,49.68],[-1.23,49.49],[-1.14,49.39],[-0.52,49.36],[-0.16,49.3],[0.14,49.4],[0.42,49.45],[0.44,49.47],[0.28,49.46],[0.13,49.51],[0.11,49.56],[0.19,49.7],[0.62,49.86],[1.24,50],[1.41,50.09],[1.59,50.25],[1.55,50.29],[1.58,50.74],[1.67,50.88],[1.77,50.93],[1.91,50.99],[2.45,51.07],[3.43,51.39],[3.88,51.36],[4.01,51.4],[4.11,51.36],[4.22,51.39],[4.01,51.44],[3.82,51.41],[3.59,51.45],[3.45,51.54],[3.55,51.59],[3.74,51.6],[3.89,51.57],[4.14,51.46],[4.28,51.47],[4.01,51.6],[4.18,51.61],[3.95,51.81],[4.03,51.93],[4.48,52.31],[4.56,52.44],[4.68,52.81],[4.77,52.94],[4.89,52.91],[5.06,52.96],[5.36,53.1],[5.53,53.27],[6.06,53.41],[6.82,53.44],[6.97,53.33],[7.2,53.28],[7.05,53.38],[7.11,53.56],[7.21,53.66],[7.63,53.7],[8.01,53.69],[8.17,53.54],[8.11,53.47],[8.2,53.43],[8.25,53.45],[8.33,53.61],[8.49,53.51],[8.49,53.39],[8.54,53.56],[8.51,53.67],[8.53,53.78],[8.62,53.88],[8.9,53.84],[9.21,53.86],[9.32,53.81],[9.59,53.6],[9.78,53.55],[9.63,53.6],[9.31,53.86],[8.98,53.93],[8.9,54],[8.91,54.26],[8.78,54.31],[8.65,54.29],[8.65,54.4],[8.95,54.47],[8.96,54.54],[8.68,54.79],[8.66,54.99],[8.57,55.13],[8.67,55.16],[8.62,55.42],[8.13,55.6],[8.19,56],[10.22,56],[10.18,55.87],[9.91,55.84],[10.02,55.76],[9.59,55.49],[9.67,55.27],[9.46,55.04],[9.69,55],[9.73,54.97],[9.7,54.93],[9.75,54.81],[9.89,54.78],[10.02,54.67],[10.03,54.58],[9.87,54.47],[10.14,54.49],[10.21,54.41],[10.36,54.44],[10.73,54.32],[11.01,54.38],[11.06,54.28],[11.01,54.18],[10.81,54.08],[10.86,54.01],[11.1,54.01],[11.4,53.95],[11.8,54.14],[12.11,54.17],[12.58,54.47],[13.03,54.41],[13.15,54.28],[13.45,54.14],[13.73,54.15],[13.82,54.02],[13.87,53.85],[13.95,53.8],[14.58,53.64],[14.56,53.82],[13.93,53.88],[13.92,54],[13.82,54.09],[13.83,54.13],[14.25,53.93],[14.38,53.92],[15,54.08],[15,56],[14.45,56],[14.26,55.89],[14.2,55.73],[14.34,55.53],[14.18,55.4],[13.81,55.43],[13.32,55.35],[12.89,55.41],[12.94,55.48],[12.97,55.75],[12.72,56]],[[-2.02,49.23],[-2.01,49.18],[-2.17,49.19],[-2.24,49.18],[-2.22,49.27]],[[-4.41,54.18],[-4.61,54.06],[-4.79,54.07],[-4.7,54.22],[-4.61,54.27],[-4.51,54.38],[-4.39,54.4],[-4.34,54.27]],[[-5.11,55.45],[-5.33,55.48],[-5.39,55.62],[-5.34,55.69],[-5.25,55.72],[-5.16,55.67],[-5.11,55.57]],[[-6.13,55.93],[-6.06,55.72],[-6.09,55.66],[-6.31,55.61],[-6.27,55.67],[-6.29,55.77],[-6.33,55.77],[-6.49,55.7],[-6.45,55.83]],[[-5.8,56],[-5.97,55.81],[-6.04,55.81],[-6.07,55.85],[-6.04,55.93],[-5.91,55.97],[-5.97,56]],[[-4.2,53.32],[-4.05,53.31],[-4.08,53.26],[-4.37,53.13],[-4.55,53.26],[-4.57,53.39],[-4.31,53.42]],[[-9.95,53.91],[-9.95,53.88],[-10.06,53.96],[-10.27,53.98],[-10.18,54.02],[-10,54],[-9.96,53.99]],[[15,55.01],[14.68,55.1],[14.72,55.24],[14.77,55.3],[15,55.2]],[[13.71,54.38],[13.74,54.31],[13.71,54.28],[13.6,54.34],[13.48,54.34],[13.42,54.25],[13.37,54.25],[13.16,54.37],[13.18,54.54],[13.23,54.58],[13.24,54.64],[13.34,54.7],[13.42,54.7],[13.49,54.62],[13.66,54.56],[13.67,54.54],[13.58,54.46]],[[12.55,54.97],[12.36,54.96],[12.18,54.89],[12.12,54.91],[12.22,54.99],[12.27,55.06]],[[11.36,54.89],[11.74,54.81],[11.77,54.68],[11.68,54.65],[11.46,54.63],[11.04,54.77],[11.06,54.94],[11.26,54.95]],[[10.06,54.89],[9.8,54.91],[9.77,55.06],[10,54.99]],[[10.73,54.75],[10.69,54.75],[10.62,54.85],[10.74,54.96],[10.95,55.16]],[[10.61,55.78],[10.53,55.78],[10.52,55.96],[10.55,55.99],[10.66,55.88]],[[11.28,54.42],[11.13,54.42],[11.01,54.47],[11.04,54.52],[11.23,54.5]],[[8.31,54.79],[8.3,54.91],[8.4,55.06],[8.45,55.05],[8.39,54.99],[8.38,54.9],[8.63,54.89],[8.35,54.85]],[[-1.18,45.9],[-1.22,45.82],[-1.37,45.97],[-1.39,46.05]],[[-1.06,50.69],[-1.25,50.59],[-1.51,50.67],[-1.56,50.67],[-1.52,50.7],[-1.31,50.77]],[[4.89,53.07],[4.79,53],[4.71,53.04],[4.89,53.18]],[[10.4,42.86],[10.43,42.82],[10.42,42.71],[10.33,42.76],[10.21,42.74],[10.13,42.74],[10.13,42.81],[10.36,42.82]],[[4.29,39.84],[3.87,39.96],[3.85,40.04],[4.06,40.07],[4.22,40.03],[4.32,39.9]],[[1.45,38.92],[1.41,38.86],[1.22,38.9],[1.25,38.97],[1.3,38.98],[1.3,39.03],[1.35,39.08],[1.56,39.12],[1.61,39.09],[1.63,39.04]],[[14.57,35.85],[14.44,35.82],[14.35,35.87],[14.35,35.98],[14.45,35.96]],[[14.81,44.98],[14.69,44.96],[14.44,45.1],[14.57,45.23]],[[14.83,44.76],[14.86,44.71],[14.66,44.8],[14.69,44.85],[14.75,44.85]],[[14.49,44.66],[14.48,44.62],[14.42,44.67],[14.31,44.9],[14.34,45.02],[14.29,45.15],[14.36,45.17],[14.39,45.03],[14.47,44.97]],[[3.95,51.74],[4.07,51.65],[3.95,51.63],[3.82,51.69],[3.73,51.68],[3.7,51.73]]];
const VILLES={"Toulouse":[1.44,43.6],"L'Isle-Jourdain":[1.08,43.61],"Auch":[0.59,43.65],"Morlaàs":[-0.26,43.35],"Oloron":[-0.61,43.19],"Jaca":[-0.55,42.57],"Puente la Reina":[-1.81,42.67],"Burgos":[-3.7,42.34],"León":[-5.57,42.6],"Saint-Jacques-de-Compostelle":[-8.54,42.88],
"Rouen":[1.1,49.44],"Évreux":[1.15,49.02],"Chartres":[1.49,48.45],"Tours":[0.69,47.39],"Poitiers":[0.34,46.58],"Saintes":[-0.63,45.75],"Bordeaux":[-0.58,44.84],"Roncevaux":[-1.32,43.01],
"Rome":[12.48,41.9],"Sienne":[11.33,43.32],"Lucques":[10.5,43.84],"Gênes":[8.93,44.41],"Arles":[4.63,43.68],"Montpellier":[3.88,43.61],
"Bruges":[3.22,51.21],"Tournai":[3.39,50.61],"Paris":[2.35,48.85],"Orléans":[1.91,47.9],
"Vézelay":[3.75,47.47],"Nevers":[3.16,46.99],"Saint-Léonard":[1.49,45.84],"Limoges":[1.26,45.83],"Périgueux":[0.72,45.18],"Mont-de-Marsan":[-0.5,43.89],"Pampelune":[-1.64,42.82],
"Tolède":[-4.02,39.86],"Ávila":[-4.7,40.66],"Ségovie":[-4.12,40.95],"Valladolid":[-4.72,41.65],"Palencia":[-4.53,42.01],"Sahagún":[-5.03,42.37],"Astorga":[-6.06,42.46],"Ponferrada":[-6.6,42.55],
"Londres":[-0.1,51.51],"Winchester":[-1.31,51.06],"Southampton":[-1.4,50.9],"Dax":[-1.05,43.71],"Saint-Jean-Pied-de-Port":[-1.24,43.16],
"Cologne":[6.96,50.94],"Aix-la-Chapelle":[6.08,50.78],"Trèves":[6.64,49.75],"Metz":[6.18,49.12],"Reims":[4.03,49.26],
"Lisbonne":[-9.14,38.71],"Santarém":[-8.68,39.24],"Tomar":[-8.41,39.6],"Coimbra":[-8.43,40.21],"Porto":[-8.61,41.15],"Barcelos":[-8.62,41.53],"Ponte de Lima":[-8.58,41.77],"Valença":[-8.64,42.03],"Tui":[-8.64,42.05]};
const LON0=-11,LON1=15,LAT0=35.5,LAT1=56,K=Math.cos(46*Math.PI/180);
const W=(LON1-LON0)*K,H=LAT1-LAT0;
const wx=lon=>(lon-(LON0+LON1)/2)*K, wz=lat=>-(lat-(LAT0+LAT1)/2);
const OR="#e9c46a",CY="#6fe6ff",FEU="#ff8a5a",GRIS="#8a8070";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

let S=null;
export function fermer(){document.querySelectorAll(".carte").forEach(n=>{if(!S||n!==S.root)n.remove()});if(!S)return;cancelAnimationFrame(S.raf);S.ro.disconnect();S.renderer.dispose();S.root.remove();S=null}

export async function ouvrir(api){
 fermer();
 const root=document.createElement("div");root.className="carte";root.setAttribute("role","dialog");root.setAttribute("aria-label","La carte des vies");
 root.innerHTML=`<style>
 .carte{position:fixed;inset:0;z-index:60;background:#07090c;color:#efe2c4;font-family:"EB Garamond",Georgia,serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
 .carte canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
 .carte .hd{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) calc(14px + env(safe-area-inset-right,0px)) 14px calc(14px + env(safe-area-inset-left,0px));background:linear-gradient(#07090cee,#07090c00);pointer-events:none}
 .carte .hd>*{pointer-events:auto}
 .carte .hd h2{margin:0;font:700 17px "Cinzel Decorative",serif;color:${OR};letter-spacing:.02em}
 .carte button{font:inherit;cursor:pointer;min-height:44px;border-radius:3px}
 .carte .ret{background:#0d0b09cc;border:1px solid #6b5230;color:#efe2c4;padding:6px 14px;font-size:16px}
 .carte .ret:focus-visible,.carte .ouv:focus-visible{outline:2px solid ${CY};outline-offset:2px}
 .carte .lab{position:absolute;left:0;top:0;transform:translate(-50%,-100%);pointer-events:none;white-space:nowrap;text-align:center;font:700 13px Cinzel,"Cinzel Decorative",serif;text-shadow:0 1px 3px #000,0 0 8px #000}
 .carte .lab small{display:block;font:italic 13px "EB Garamond",serif;color:#c9b48e;text-shadow:0 1px 3px #000}
 .carte .fiche{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:520px;margin:0 auto;background:linear-gradient(#14100cf2,#0b0908f5);border:1px solid #8a6a2a;outline:1px solid #3a2a16;outline-offset:3px;padding:14px 16px 16px;transform:translateY(130%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
 .carte .fiche.on{transform:none}
 .carte .fiche .x{position:absolute;right:6px;top:-22px;width:40px;height:40px;min-height:40px;border-radius:50%;background:#14100c;border:1px solid #8a6a2a;color:#e9c46a;font-size:22px;line-height:1;padding:0}
 .carte .fiche .st{margin-right:30px}
 .carte .fiche b{font:700 20px "Cinzel Decorative",serif;color:${OR}}
 .carte .fiche .st{float:right;font-size:14px;font-style:italic;margin-top:4px}
 .carte .fiche p{margin:6px 0 0;font-size:16px;line-height:1.4}
 .carte .fiche .hl{color:#c9b48e;font-size:15px}
 .carte .fiche .der{font-style:italic;color:#ffd9a3}
 .carte .ouv{display:block;width:100%;margin-top:12px;background:#9e1b1b;border:1px solid #6e1010;color:#f8ecd0;font-weight:600;font-size:17px;text-align:center}
 .carte .aide{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom,0px));text-align:center;font-style:italic;font-size:15px;color:#a99878;transition:opacity .6s;pointer-events:none}
 .carte .noms{position:absolute;left:0;right:0;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:0 12px;transition:opacity .3s}
 .carte .noms button{min-height:40px;padding:4px 12px;background:#0d0b09d9;border:1px solid #4a3e2e;color:#efe2c4;font:600 13px Cinzel,serif;display:flex;align-items:center;gap:6px}
 .carte .noms i{width:8px;height:8px;border-radius:50%;display:inline-block}
 .carte .noms.off{opacity:0;pointer-events:none}
 .carte .aide{bottom:calc(66px + env(safe-area-inset-bottom,0px))!important}
 .carte .ch{position:absolute;inset:0;display:grid;place-items:center;font-style:italic;color:#a99878}
 @media (prefers-reduced-motion:reduce){.carte .fiche{transition:none}}
 </style><canvas></canvas><div class="labs"></div><div class="ch">La carte se déplie…</div>
 <div class="hd"><button class="ret" type="button">← Retour</button><h2>La carte des vies</h2><span style="width:70px"></span></div>
 <p class="aide">Touche une figurine pour voir sa vie</p><nav class="noms" aria-label="Aller à une vie"></nav>
 <div class="fiche" aria-live="polite"></div>`;
 document.body.appendChild(root);
 const noms=root.querySelector(".noms"),cv=root.querySelector("canvas"),labs=root.querySelector(".labs"),fiche=root.querySelector(".fiche"),aide=root.querySelector(".aide");
 root.querySelector(".ret").onclick=()=>{fermer();api.retour()};
 const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

 const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene();scene.background=new THREE.Color("#07090c");scene.fog=new THREE.Fog("#07090c",18,42);
 const cam=new THREE.PerspectiveCamera(34,1,.1,100);
 scene.add(new THREE.HemisphereLight("#9fb4c8","#1a120a",.55));
 const sun=new THREE.DirectionalLight("#ffd9a3",2.2);sun.position.set(-6,10,5);sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:40});sun.shadow.bias=-.0008;scene.add(sun,sun.target);

 /* ---- le parchemin de la carte, dessiné à la main ---- */
 const lives=api.vies();
 const TW=2048,TH=Math.round(TW*H/W),cx=document.createElement("canvas");cx.width=TW;cx.height=TH;const g=cx.getContext("2d");
 const px=lon=>(lon-LON0)/(LON1-LON0)*TW,py=lat=>(LAT1-lat)/(LAT1-LAT0)*TH;
 try{await Promise.race([Promise.all([document.fonts.load('italic 30px "EB Garamond"'),document.fonts.load('700 30px "Cinzel Decorative"')]),new Promise(r=>setTimeout(r,1500))])}catch(e){}
 let sea=g.createRadialGradient(TW*.45,TH*.55,100,TW*.45,TH*.55,TW*.9);sea.addColorStop(0,"#0c1622");sea.addColorStop(1,"#04070b");g.fillStyle=sea;g.fillRect(0,0,TW,TH);
 g.strokeStyle="rgba(111,230,255,.05)";g.lineWidth=1;for(let i=1;i<40;i++){g.beginPath();g.moveTo(0,i*TH/40);g.lineTo(TW,i*TH/40);g.stroke()}
 const land=new Path2D();for(const poly of LAND){poly.forEach(([lo,la],i)=>i?land.lineTo(px(lo),py(la)):land.moveTo(px(lo),py(la)));land.closePath()}
 g.save();g.shadowColor="rgba(233,196,106,.25)";g.shadowBlur=18;g.fillStyle="#362a1c";g.fill(land);g.restore();
 g.save();g.clip(land);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${Math.random()<.5?"255,230,180":"0,0,0"},${Math.random()*.05})`;g.fillRect(Math.random()*TW,Math.random()*TH,2+Math.random()*3,2+Math.random()*3)}
 const sh=g.createLinearGradient(0,0,0,TH);sh.addColorStop(0,"rgba(0,0,0,.25)");sh.addColorStop(.5,"rgba(0,0,0,0)");sh.addColorStop(1,"rgba(0,0,0,.2)");g.fillStyle=sh;g.fillRect(0,0,TW,TH);g.restore();
 g.strokeStyle="rgba(233,196,106,.55)";g.lineWidth=2;g.stroke(land);
 /* montagnes : Pyrénées et Alpes, en petits chevrons */
 const mts=[[-1.6,43.05],[-1.0,42.95],[-0.4,42.85],[0.2,42.75],[0.8,42.65],[1.4,42.55],[2.0,42.5],[6.9,45.9],[7.6,46.1],[8.4,46.4],[9.2,46.5],[10.0,46.5],[10.8,46.7],[6.6,45.2],[7.2,44.4],[-6.3,43.0],[-5.4,43.05],[-4.6,43.1],[-4.6,40.4],[-4.0,40.8],[-3.5,41.0],[2.8,45.6],[2.9,45.1]];
 g.strokeStyle="rgba(201,180,142,.35)";g.lineWidth=2.5;for(const [lo,la] of mts){const x=px(lo),y=py(la);g.beginPath();g.moveTo(x-11,y+6);g.lineTo(x,y-9);g.lineTo(x+11,y+6);g.stroke()}
 g.fillStyle="rgba(79,122,153,.75)";g.font='italic 38px "EB Garamond",serif';g.textAlign="center";
 g.fillText("Océan",px(-8.5),py(46));g.fillText("Mer Méditerranée",px(5),py(41));g.fillText("Mer du Nord",px(3),py(54.4));g.font='italic 30px "EB Garamond",serif';g.fillText("Manche",px(-2.6),py(50.15));
 const villesVues=new Map();
 const tracer=(L)=>{const pts=L.route.map(n=>VILLES[n]).filter(Boolean);if(pts.length<2)return;const cur=L.ici,dest=L.dest;
  const col=L.done?"rgba(138,128,112,.5)":L.courante?OR:"rgba(239,226,196,.6)";
  g.lineCap="round";g.lineJoin="round";
  g.setLineDash([]);g.strokeStyle=col;g.lineWidth=L.courante?7:4;g.beginPath();pts.slice(0,cur+1).forEach((p,i)=>i?g.lineTo(px(p[0]),py(p[1])):g.moveTo(px(p[0]),py(p[1])));if(cur>0)g.stroke();
  if(!L.sed&&!L.done){g.setLineDash([3,14]);g.lineWidth=L.courante?5:3;g.strokeStyle=L.courante?"rgba(201,162,74,.9)":"rgba(239,226,196,.35)";g.beginPath();pts.slice(cur,dest+1).forEach((p,i)=>i?g.lineTo(px(p[0]),py(p[1])):g.moveTo(px(p[0]),py(p[1])));g.stroke()}
  g.setLineDash([]);
  L.route.forEach((n,i)=>{if(!VILLES[n])return;const v=villesVues.get(n)||{n,fait:false,cour:false,lab:false};if(i<=cur)v.fait=true;if(L.courante)v.cour=true;if(i===0||i===cur)v.lab=true;villesVues.set(n,v)})};
 lives.filter(L=>!L.courante).forEach(tracer);lives.filter(L=>L.courante).forEach(tracer);
 for(const v of villesVues.values()){const [lo,la]=VILLES[v.n],x=px(lo),y=py(la),dest=v.n==="Saint-Jacques-de-Compostelle";
  g.fillStyle=v.fait?OR:"#b39a74";g.beginPath();g.arc(x,y,dest?8:v.lab?5.5:3.5,0,7);g.fill();
  if(!v.lab&&!dest)continue;
  g.font=dest?'700 24px "Cinzel Decorative",serif':'italic 21px "EB Garamond",serif';g.fillStyle=dest?OR:v.cour?"#e8d8b4":"#a99878";g.textAlign="left";
  g.shadowColor="#000";g.shadowBlur=6;g.fillText(dest?"Compostelle":v.n,x+10,y+(dest?-12:7));g.shadowBlur=0}
 g.strokeStyle="#8a6a2a";g.lineWidth=6;g.strokeRect(3,3,TW-6,TH-6);
 const tex=new THREE.CanvasTexture(cx);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const plan=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:tex,roughness:.92,metalness:0}));
 plan.rotation.x=-Math.PI/2;plan.receiveShadow=true;scene.add(plan);
 const socle=new THREE.Mesh(new THREE.BoxGeometry(W+.5,.4,H+.5),new THREE.MeshStandardMaterial({color:"#2a1d10",roughness:.8}));socle.position.y=-.21;socle.receiveShadow=true;scene.add(socle);

 /* ---- les figurines (sculptées avec Tripo) ---- */
 const charger=async(urls)=>{const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js').catch(()=>({}));
  if(!GLTFLoader)return null;const {MeshoptDecoder}=await import('three/addons/libs/meshopt_decoder.module.js');
  const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);
  for(const u of urls){try{const gl=await l.loadAsync(u);return gl.scene}catch(e){}}return null};
 const norm=(o,h)=>{const b=new THREE.Box3().setFromObject(o),s=h/(b.max.y-b.min.y);o.scale.setScalar(s);const b2=new THREE.Box3().setFromObject(o),c=b2.getCenter(new THREE.Vector3());o.position.set(-c.x,-b2.min.y,-c.z);const w=new THREE.Group();w.add(o);o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return w};
 const repli=()=>{const gr=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:"#5a3a22",roughness:.6});const c=new THREE.Mesh(new THREE.ConeGeometry(.18,.55,20),m);c.position.y=.3;const t=new THREE.Mesh(new THREE.SphereGeometry(.1,20,14),m);t.position.y=.62;const b=new THREE.Mesh(new THREE.CylinderGeometry(.2,.22,.06,24),m);b.position.y=.03;gr.add(c,t,b);gr.traverse(x=>{if(x.isMesh)x.castShadow=true});return gr};
 const [pionM,eglM]=await Promise.all([charger(api.modeles.pion),charger(api.modeles.eglise)]);
 root.querySelector(".ch").remove();
 const pion=pionM?norm(pionM,.95):null;
 if(eglM){const e=norm(eglM,.55);e.position.set(wx(-8.54),0,wz(42.88)-.35);scene.add(e)}
 const pions=[],parVille={};
 lives.forEach(L=>{const n=L.route[L.ici],v=VILLES[n];if(!v)return;const k=n;parVille[k]=(parVille[k]||0)+1;});
 const compte={};
 lives.forEach(L=>{const n=L.route[L.ici],v=VILLES[n];if(!v)return;const tot=parVille[n],j=(compte[n]=(compte[n]||0)+1)-1;
  const a=j/tot*Math.PI*2,r=tot>1?.32:0;
  const grp=new THREE.Group();grp.position.set(wx(v[0])+Math.cos(a)*r,0,wz(v[1])+Math.sin(a)*r);
  const fig=pion?pion.clone(true):repli();
  if(L.done){fig.rotation.z=Math.PI/2;fig.position.y=.12;fig.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color&&m.material.color.multiplyScalar(.45)}})}
  const col=L.done?GRIS:L.appel?FEU:L.courante?CY:OR;
  const anneau=new THREE.Mesh(new THREE.RingGeometry(.22,.29,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:L.done?.35:.9,side:THREE.DoubleSide,depthWrite:false}));anneau.rotation.x=-Math.PI/2;anneau.position.y=.012;
  const halo=new THREE.Mesh(new THREE.CircleGeometry(.5,48),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:L.done?0:.16,depthWrite:false}));halo.rotation.x=-Math.PI/2;halo.position.y=.01;
  grp.add(halo,anneau,fig);
  const hit=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.1,12),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=.5;hit.userData.L=L;grp.add(hit);
  scene.add(grp);
  const lab=document.createElement("div");lab.className="lab";lab.style.color=col;lab.innerHTML=`${esc(L.nom)}<small>${esc(L.appel&&!L.done?"t'appelle !":n==="Saint-Jacques-de-Compostelle"?"Compostelle":n)}</small>`;labs.appendChild(lab);
  pions.push({L,grp,hit,anneau,halo,lab,col})});

 /* ---- caméra : glisser pour se déplacer, pincer pour zoomer, toucher pour choisir ---- */
 const cur=pions.find(p=>p.L.courante)||pions[0];
 const cible=new THREE.Vector3(cur?cur.grp.position.x:0,0,cur?cur.grp.position.z:0),vis={x:cible.x,z:cible.z+1,d:reduce?12:22},want={x:cible.x,z:cible.z+1,d:12};
 const TILT=0.95;
 const place=()=>{cam.position.set(vis.x,Math.sin(TILT)*vis.d,vis.z+Math.cos(TILT)*vis.d);cam.lookAt(vis.x,0,vis.z)};
 const clamp=()=>{want.x=Math.max(-W/2,Math.min(W/2,want.x));want.z=Math.max(-H/2,Math.min(H/2,want.z));want.d=Math.max(3.2,Math.min(26,want.d))};
 const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),sol=new THREE.Plane(new THREE.Vector3(0,1,0),0);
 const auSol=(x,y)=>{const r=cv.getBoundingClientRect();ndc.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);const p=new THREE.Vector3();return ray.ray.intersectPlane(sol,p)?p:null};
 const ptrs=new Map();let drag=null,pinch=null,moved=0;
 cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;
  if(ptrs.size===1){const p=auSol(e.clientX,e.clientY);drag=p?{p,x:want.x,z:want.z}:null}
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d0:Math.hypot(a.x-b.x,a.y-b.y),dd:want.d};drag=null}});
 cv.addEventListener("pointermove",e=>{if(!ptrs.has(e.pointerId))return;const o=ptrs.get(e.pointerId);moved+=Math.abs(e.clientX-o.x)+Math.abs(e.clientY-o.y);o.x=e.clientX;o.y=e.clientY;
  if(pinch&&ptrs.size===2){const [a,b]=[...ptrs.values()];want.d=pinch.dd*pinch.d0/Math.max(20,Math.hypot(a.x-b.x,a.y-b.y));clamp();vis.d=want.d}
  else if(drag){const sx=vis.x,sz=vis.z;vis.x=want.x;vis.z=want.z;place();const p=auSol(e.clientX,e.clientY);vis.x=sx;vis.z=sz;if(p){want.x-=p.x-drag.p.x;want.z-=p.z-drag.p.z;clamp();vis.x=want.x;vis.z=want.z}}});
 const up=e=>{const tap=ptrs.size===1&&moved<10;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size)drag=null;if(tap)toucher(e.clientX,e.clientY)};
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",e=>{ptrs.delete(e.pointerId);drag=pinch=null});
 cv.addEventListener("wheel",e=>{e.preventDefault();want.d*=Math.exp(e.deltaY*.0012);clamp()},{passive:false});
 let choisi=null;
 function choisir(p){choisi=p;aide.style.opacity=0;
  noms.classList.toggle("off",!!p);
  if(!p){fiche.classList.remove("on");return}
  const L=p.L;want.x=p.grp.position.x;want.z=p.grp.position.z+.9;want.d=Math.min(want.d,10);clamp();
  fiche.innerHTML=`<button class="x" type="button" aria-label="Fermer la fiche">×</button><span class="st" style="color:${p.col}">${esc(L.etat)}</span><b>${esc(L.nom)}</b><p class="hl">${esc(L.titre)}</p>${L.der?`<p class="der">${esc(L.der)}</p>`:""}<button class="ouv" type="button">${L.courante?"Revenir à sa vie":L.appel&&!L.done?"Lui répondre":"Ouvrir sa vie"}</button>`;
  fiche.querySelector(".x").onclick=()=>choisir(null);fiche.querySelector(".ouv").onclick=()=>{fermer();api.choisir(L.i)};fiche.classList.add("on");fiche.querySelector(".ouv").focus({preventScroll:true})}
 function toucher(x,y){const r=cv.getBoundingClientRect();ndc.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);const h=ray.intersectObjects(pions.map(p=>p.hit))[0];
  if(h)choisir(pions.find(p=>p.hit===h.object));else if(fiche.classList.contains("on"))choisir(null)}
 if(pions.length>1)pions.forEach(p=>{const b=document.createElement("button");b.type="button";b.innerHTML=`<i style="background:${p.col}"></i>${esc(p.L.nom)}`;b.onclick=()=>choisir(p);noms.appendChild(b)});
 root.addEventListener("keydown",e=>{if(e.key==="Escape"){fermer();api.retour()}});

 const ro=new ResizeObserver(()=>{const w=root.clientWidth,h=root.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()});ro.observe(root);
 const v3=new THREE.Vector3();let t0=performance.now();
 const boucle=t=>{S.raf=requestAnimationFrame(boucle);const dt=Math.min(.05,(t-t0)/1000);t0=t;const k=reduce?1:1-Math.pow(.0015,dt);
  vis.x+=(want.x-vis.x)*k;vis.z+=(want.z-vis.z)*k;vis.d+=(want.d-vis.d)*k;place();
  const w=root.clientWidth,h=root.clientHeight;
  for(const p of pions){const puls=p.L.appel&&!p.L.done&&!reduce?1+.18*Math.sin(t/260):p===choisi?1.15:1;p.anneau.scale.setScalar(puls);p.halo.material.opacity=p.L.done?0:(p===choisi?.3:.16)*(p.L.appel?1+.5*Math.sin(t/260):1);
   v3.copy(p.grp.position);v3.y=1.0;v3.project(cam);const vis_=v3.z<1&&Math.abs(v3.x)<1.2&&Math.abs(v3.y)<1.2;const ly=(-v3.y*.5+.5)*h;p.lab.style.display=vis_&&vis.d<22&&ly>92?"":"none";p.lab.style.transform=`translate(${(v3.x*.5+.5)*w}px,${(-v3.y*.5+.5)*h}px) translate(-50%,-100%)`}
  renderer.render(scene,cam)};
 S={root,renderer,ro,raf:0};boucle(t0);
 setTimeout(()=>{aide.style.opacity=0},6000);
}
