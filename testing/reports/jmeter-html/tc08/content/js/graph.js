/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 69.0, "minX": 0.0, "maxY": 6255.0, "series": [{"data": [[0.0, 69.0], [0.1, 69.0], [0.2, 69.0], [0.3, 69.0], [0.4, 72.0], [0.5, 72.0], [0.6, 72.0], [0.7, 72.0], [0.8, 79.0], [0.9, 79.0], [1.0, 79.0], [1.1, 79.0], [1.2, 79.0], [1.3, 92.0], [1.4, 92.0], [1.5, 92.0], [1.6, 129.0], [1.7, 129.0], [1.8, 129.0], [1.9, 129.0], [2.0, 133.0], [2.1, 133.0], [2.2, 133.0], [2.3, 133.0], [2.4, 136.0], [2.5, 136.0], [2.6, 136.0], [2.7, 136.0], [2.8, 137.0], [2.9, 137.0], [3.0, 137.0], [3.1, 137.0], [3.2, 138.0], [3.3, 138.0], [3.4, 138.0], [3.5, 138.0], [3.6, 142.0], [3.7, 142.0], [3.8, 142.0], [3.9, 142.0], [4.0, 161.0], [4.1, 161.0], [4.2, 161.0], [4.3, 161.0], [4.4, 195.0], [4.5, 195.0], [4.6, 195.0], [4.7, 195.0], [4.8, 202.0], [4.9, 202.0], [5.0, 202.0], [5.1, 202.0], [5.2, 203.0], [5.3, 203.0], [5.4, 203.0], [5.5, 203.0], [5.6, 203.0], [5.7, 207.0], [5.8, 207.0], [5.9, 207.0], [6.0, 207.0], [6.1, 207.0], [6.2, 207.0], [6.3, 207.0], [6.4, 208.0], [6.5, 208.0], [6.6, 208.0], [6.7, 208.0], [6.8, 208.0], [6.9, 222.0], [7.0, 222.0], [7.1, 222.0], [7.2, 222.0], [7.3, 268.0], [7.4, 268.0], [7.5, 268.0], [7.6, 268.0], [7.7, 268.0], [7.8, 268.0], [7.9, 268.0], [8.0, 268.0], [8.1, 268.0], [8.2, 268.0], [8.3, 268.0], [8.4, 272.0], [8.5, 272.0], [8.6, 272.0], [8.7, 272.0], [8.8, 301.0], [8.9, 301.0], [9.0, 301.0], [9.1, 301.0], [9.2, 301.0], [9.3, 327.0], [9.4, 327.0], [9.5, 327.0], [9.6, 327.0], [9.7, 327.0], [9.8, 327.0], [9.9, 327.0], [10.0, 327.0], [10.1, 328.0], [10.2, 328.0], [10.3, 328.0], [10.4, 328.0], [10.5, 328.0], [10.6, 328.0], [10.7, 328.0], [10.8, 328.0], [10.9, 328.0], [11.0, 328.0], [11.1, 328.0], [11.2, 328.0], [11.3, 344.0], [11.4, 344.0], [11.5, 344.0], [11.6, 344.0], [11.7, 371.0], [11.8, 371.0], [11.9, 371.0], [12.0, 371.0], [12.1, 389.0], [12.2, 389.0], [12.3, 389.0], [12.4, 389.0], [12.5, 389.0], [12.6, 389.0], [12.7, 389.0], [12.8, 389.0], [12.9, 398.0], [13.0, 398.0], [13.1, 398.0], [13.2, 398.0], [13.3, 398.0], [13.4, 398.0], [13.5, 398.0], [13.6, 398.0], [13.7, 398.0], [13.8, 398.0], [13.9, 398.0], [14.0, 398.0], [14.1, 399.0], [14.2, 399.0], [14.3, 399.0], [14.4, 399.0], [14.5, 399.0], [14.6, 399.0], [14.7, 399.0], [14.8, 399.0], [14.9, 400.0], [15.0, 400.0], [15.1, 400.0], [15.2, 400.0], [15.3, 409.0], [15.4, 409.0], [15.5, 409.0], [15.6, 409.0], [15.7, 410.0], [15.8, 410.0], [15.9, 410.0], [16.0, 410.0], [16.1, 415.0], [16.2, 415.0], [16.3, 415.0], [16.4, 415.0], [16.5, 417.0], [16.6, 417.0], [16.7, 417.0], [16.8, 432.0], [16.9, 432.0], [17.0, 432.0], [17.1, 432.0], [17.2, 432.0], [17.3, 432.0], [17.4, 432.0], [17.5, 432.0], [17.6, 433.0], [17.7, 433.0], [17.8, 433.0], [17.9, 433.0], [18.0, 457.0], [18.1, 457.0], [18.2, 457.0], [18.3, 457.0], [18.4, 458.0], [18.5, 458.0], [18.6, 458.0], [18.7, 458.0], [18.8, 471.0], [18.9, 471.0], [19.0, 471.0], [19.1, 471.0], [19.2, 472.0], [19.3, 472.0], [19.4, 472.0], [19.5, 472.0], [19.6, 472.0], [19.7, 472.0], [19.8, 472.0], [19.9, 472.0], [20.0, 514.0], [20.1, 514.0], [20.2, 514.0], [20.3, 514.0], [20.4, 518.0], [20.5, 518.0], [20.6, 518.0], [20.7, 518.0], [20.8, 536.0], [20.9, 536.0], [21.0, 536.0], [21.1, 536.0], [21.2, 537.0], [21.3, 537.0], [21.4, 537.0], [21.5, 537.0], [21.6, 537.0], [21.7, 537.0], [21.8, 537.0], [21.9, 537.0], [22.0, 537.0], [22.1, 537.0], [22.2, 537.0], [22.3, 537.0], [22.4, 538.0], [22.5, 538.0], [22.6, 538.0], [22.7, 538.0], [22.8, 541.0], [22.9, 541.0], [23.0, 541.0], [23.1, 541.0], [23.2, 541.0], [23.3, 541.0], [23.4, 541.0], [23.5, 541.0], [23.6, 542.0], [23.7, 542.0], [23.8, 542.0], [23.9, 542.0], [24.0, 567.0], [24.1, 567.0], [24.2, 567.0], [24.3, 567.0], [24.4, 571.0], [24.5, 571.0], [24.6, 571.0], [24.7, 571.0], [24.8, 571.0], [24.9, 571.0], [25.0, 571.0], [25.1, 571.0], [25.2, 571.0], [25.3, 571.0], [25.4, 571.0], [25.5, 571.0], [25.6, 571.0], [25.7, 571.0], [25.8, 571.0], [25.9, 571.0], [26.0, 571.0], [26.1, 571.0], [26.2, 571.0], [26.3, 571.0], [26.4, 571.0], [26.5, 571.0], [26.6, 571.0], [26.7, 571.0], [26.8, 571.0], [26.9, 571.0], [27.0, 571.0], [27.1, 571.0], [27.2, 571.0], [27.3, 571.0], [27.4, 571.0], [27.5, 571.0], [27.6, 572.0], [27.7, 572.0], [27.8, 572.0], [27.9, 572.0], [28.0, 572.0], [28.1, 572.0], [28.2, 572.0], [28.3, 572.0], [28.4, 574.0], [28.5, 574.0], [28.6, 574.0], [28.7, 574.0], [28.8, 600.0], [28.9, 600.0], [29.0, 600.0], [29.1, 600.0], [29.2, 602.0], [29.3, 602.0], [29.4, 602.0], [29.5, 602.0], [29.6, 603.0], [29.7, 603.0], [29.8, 603.0], [29.9, 603.0], [30.0, 603.0], [30.1, 603.0], [30.2, 603.0], [30.3, 603.0], [30.4, 603.0], [30.5, 603.0], [30.6, 603.0], [30.7, 603.0], [30.8, 612.0], [30.9, 612.0], [31.0, 612.0], [31.1, 612.0], [31.2, 620.0], [31.3, 620.0], [31.4, 620.0], [31.5, 620.0], [31.6, 632.0], [31.7, 632.0], [31.8, 632.0], [31.9, 632.0], [32.0, 632.0], [32.1, 632.0], [32.2, 632.0], [32.3, 632.0], [32.4, 633.0], [32.5, 633.0], [32.6, 633.0], [32.7, 633.0], [32.8, 633.0], [32.9, 633.0], [33.0, 633.0], [33.1, 633.0], [33.2, 634.0], [33.3, 634.0], [33.4, 634.0], [33.5, 634.0], [33.6, 660.0], [33.7, 660.0], [33.8, 660.0], [33.9, 660.0], [34.0, 661.0], [34.1, 661.0], [34.2, 661.0], [34.3, 661.0], [34.4, 662.0], [34.5, 662.0], [34.6, 662.0], [34.7, 662.0], [34.8, 662.0], [34.9, 662.0], [35.0, 662.0], [35.1, 662.0], [35.2, 663.0], [35.3, 663.0], [35.4, 663.0], [35.5, 663.0], [35.6, 665.0], [35.7, 665.0], [35.8, 665.0], [35.9, 665.0], [36.0, 665.0], [36.1, 665.0], [36.2, 665.0], [36.3, 665.0], [36.4, 665.0], [36.5, 665.0], [36.6, 665.0], [36.7, 665.0], [36.8, 669.0], [36.9, 669.0], [37.0, 669.0], [37.1, 669.0], [37.2, 670.0], [37.3, 670.0], [37.4, 670.0], [37.5, 670.0], [37.6, 674.0], [37.7, 674.0], [37.8, 674.0], [37.9, 674.0], [38.0, 675.0], [38.1, 675.0], [38.2, 675.0], [38.3, 675.0], [38.4, 675.0], [38.5, 675.0], [38.6, 675.0], [38.7, 675.0], [38.8, 676.0], [38.9, 676.0], [39.0, 676.0], [39.1, 676.0], [39.2, 677.0], [39.3, 677.0], [39.4, 677.0], [39.5, 677.0], [39.6, 686.0], [39.7, 686.0], [39.8, 686.0], [39.9, 686.0], [40.0, 694.0], [40.1, 694.0], [40.2, 694.0], [40.3, 694.0], [40.4, 695.0], [40.5, 695.0], [40.6, 695.0], [40.7, 695.0], [40.8, 705.0], [40.9, 705.0], [41.0, 705.0], [41.1, 705.0], [41.2, 706.0], [41.3, 706.0], [41.4, 706.0], [41.5, 706.0], [41.6, 706.0], [41.7, 706.0], [41.8, 706.0], [41.9, 706.0], [42.0, 713.0], [42.1, 713.0], [42.2, 713.0], [42.3, 713.0], [42.4, 724.0], [42.5, 724.0], [42.6, 724.0], [42.7, 724.0], [42.8, 724.0], [42.9, 724.0], [43.0, 724.0], [43.1, 724.0], [43.2, 724.0], [43.3, 724.0], [43.4, 724.0], [43.5, 724.0], [43.6, 724.0], [43.7, 724.0], [43.8, 724.0], [43.9, 724.0], [44.0, 724.0], [44.1, 724.0], [44.2, 724.0], [44.3, 724.0], [44.4, 724.0], [44.5, 724.0], [44.6, 724.0], [44.7, 724.0], [44.8, 724.0], [44.9, 724.0], [45.0, 724.0], [45.1, 724.0], [45.2, 725.0], [45.3, 725.0], [45.4, 725.0], [45.5, 725.0], [45.6, 725.0], [45.7, 725.0], [45.8, 725.0], [45.9, 725.0], [46.0, 725.0], [46.1, 725.0], [46.2, 725.0], [46.3, 725.0], [46.4, 738.0], [46.5, 738.0], [46.6, 738.0], [46.7, 738.0], [46.8, 738.0], [46.9, 738.0], [47.0, 738.0], [47.1, 738.0], [47.2, 739.0], [47.3, 739.0], [47.4, 739.0], [47.5, 739.0], [47.6, 739.0], [47.7, 739.0], [47.8, 739.0], [47.9, 739.0], [48.0, 740.0], [48.1, 740.0], [48.2, 740.0], [48.3, 740.0], [48.4, 740.0], [48.5, 740.0], [48.6, 740.0], [48.7, 740.0], [48.8, 743.0], [48.9, 743.0], [49.0, 743.0], [49.1, 743.0], [49.2, 744.0], [49.3, 744.0], [49.4, 744.0], [49.5, 744.0], [49.6, 745.0], [49.7, 745.0], [49.8, 745.0], [49.9, 745.0], [50.0, 746.0], [50.1, 746.0], [50.2, 746.0], [50.3, 746.0], [50.4, 747.0], [50.5, 747.0], [50.6, 747.0], [50.7, 747.0], [50.8, 747.0], [50.9, 747.0], [51.0, 747.0], [51.1, 747.0], [51.2, 748.0], [51.3, 748.0], [51.4, 748.0], [51.5, 748.0], [51.6, 748.0], [51.7, 748.0], [51.8, 748.0], [51.9, 748.0], [52.0, 749.0], [52.1, 749.0], [52.2, 749.0], [52.3, 749.0], [52.4, 757.0], [52.5, 757.0], [52.6, 757.0], [52.7, 757.0], [52.8, 765.0], [52.9, 765.0], [53.0, 765.0], [53.1, 765.0], [53.2, 769.0], [53.3, 769.0], [53.4, 769.0], [53.5, 769.0], [53.6, 770.0], [53.7, 770.0], [53.8, 770.0], [53.9, 770.0], [54.0, 782.0], [54.1, 782.0], [54.2, 782.0], [54.3, 782.0], [54.4, 782.0], [54.5, 782.0], [54.6, 782.0], [54.7, 782.0], [54.8, 796.0], [54.9, 796.0], [55.0, 796.0], [55.1, 796.0], [55.2, 801.0], [55.3, 801.0], [55.4, 801.0], [55.5, 801.0], [55.6, 802.0], [55.7, 802.0], [55.8, 802.0], [55.9, 802.0], [56.0, 802.0], [56.1, 802.0], [56.2, 802.0], [56.3, 802.0], [56.4, 803.0], [56.5, 803.0], [56.6, 803.0], [56.7, 803.0], [56.8, 803.0], [56.9, 803.0], [57.0, 803.0], [57.1, 803.0], [57.2, 803.0], [57.3, 803.0], [57.4, 803.0], [57.5, 803.0], [57.6, 803.0], [57.7, 803.0], [57.8, 803.0], [57.9, 803.0], [58.0, 805.0], [58.1, 805.0], [58.2, 805.0], [58.3, 805.0], [58.4, 808.0], [58.5, 808.0], [58.6, 808.0], [58.7, 808.0], [58.8, 808.0], [58.9, 808.0], [59.0, 808.0], [59.1, 808.0], [59.2, 808.0], [59.3, 808.0], [59.4, 808.0], [59.5, 808.0], [59.6, 808.0], [59.7, 808.0], [59.8, 808.0], [59.9, 808.0], [60.0, 808.0], [60.1, 808.0], [60.2, 808.0], [60.3, 808.0], [60.4, 809.0], [60.5, 809.0], [60.6, 809.0], [60.7, 809.0], [60.8, 809.0], [60.9, 809.0], [61.0, 809.0], [61.1, 809.0], [61.2, 819.0], [61.3, 819.0], [61.4, 819.0], [61.5, 819.0], [61.6, 848.0], [61.7, 848.0], [61.8, 848.0], [61.9, 848.0], [62.0, 849.0], [62.1, 849.0], [62.2, 849.0], [62.3, 849.0], [62.4, 852.0], [62.5, 852.0], [62.6, 852.0], [62.7, 852.0], [62.8, 852.0], [62.9, 852.0], [63.0, 852.0], [63.1, 852.0], [63.2, 853.0], [63.3, 853.0], [63.4, 853.0], [63.5, 853.0], [63.6, 854.0], [63.7, 854.0], [63.8, 854.0], [63.9, 854.0], [64.0, 856.0], [64.1, 856.0], [64.2, 856.0], [64.3, 856.0], [64.4, 868.0], [64.5, 868.0], [64.6, 868.0], [64.7, 868.0], [64.8, 877.0], [64.9, 877.0], [65.0, 877.0], [65.1, 877.0], [65.2, 877.0], [65.3, 877.0], [65.4, 877.0], [65.5, 877.0], [65.6, 878.0], [65.7, 878.0], [65.8, 878.0], [65.9, 878.0], [66.0, 884.0], [66.1, 884.0], [66.2, 884.0], [66.3, 884.0], [66.4, 888.0], [66.5, 888.0], [66.6, 888.0], [66.7, 888.0], [66.8, 888.0], [66.9, 888.0], [67.0, 888.0], [67.1, 888.0], [67.2, 903.0], [67.3, 903.0], [67.4, 903.0], [67.5, 903.0], [67.6, 904.0], [67.7, 904.0], [67.8, 904.0], [67.9, 904.0], [68.0, 939.0], [68.1, 939.0], [68.2, 939.0], [68.3, 939.0], [68.4, 939.0], [68.5, 939.0], [68.6, 939.0], [68.7, 939.0], [68.8, 939.0], [68.9, 939.0], [69.0, 939.0], [69.1, 939.0], [69.2, 941.0], [69.3, 941.0], [69.4, 941.0], [69.5, 941.0], [69.6, 943.0], [69.7, 943.0], [69.8, 943.0], [69.9, 943.0], [70.0, 970.0], [70.1, 970.0], [70.2, 970.0], [70.3, 970.0], [70.4, 970.0], [70.5, 970.0], [70.6, 970.0], [70.7, 970.0], [70.8, 990.0], [70.9, 990.0], [71.0, 990.0], [71.1, 990.0], [71.2, 993.0], [71.3, 993.0], [71.4, 993.0], [71.5, 993.0], [71.6, 998.0], [71.7, 998.0], [71.8, 998.0], [71.9, 998.0], [72.0, 1001.0], [72.1, 1001.0], [72.2, 1001.0], [72.3, 1001.0], [72.4, 1002.0], [72.5, 1002.0], [72.6, 1002.0], [72.7, 1002.0], [72.8, 1006.0], [72.9, 1006.0], [73.0, 1006.0], [73.1, 1006.0], [73.2, 1007.0], [73.3, 1007.0], [73.4, 1007.0], [73.5, 1007.0], [73.6, 1008.0], [73.7, 1008.0], [73.8, 1008.0], [73.9, 1008.0], [74.0, 1009.0], [74.1, 1009.0], [74.2, 1009.0], [74.3, 1009.0], [74.4, 1009.0], [74.5, 1009.0], [74.6, 1009.0], [74.7, 1009.0], [74.8, 1009.0], [74.9, 1009.0], [75.0, 1009.0], [75.1, 1009.0], [75.2, 1010.0], [75.3, 1010.0], [75.4, 1010.0], [75.5, 1010.0], [75.6, 1059.0], [75.7, 1059.0], [75.8, 1059.0], [75.9, 1059.0], [76.0, 1060.0], [76.1, 1060.0], [76.2, 1060.0], [76.3, 1060.0], [76.4, 1062.0], [76.5, 1062.0], [76.6, 1062.0], [76.7, 1062.0], [76.8, 1062.0], [76.9, 1124.0], [77.0, 1124.0], [77.1, 1124.0], [77.2, 1124.0], [77.3, 1124.0], [77.4, 1124.0], [77.5, 1124.0], [77.6, 1124.0], [77.7, 1132.0], [77.8, 1132.0], [77.9, 1132.0], [78.0, 1132.0], [78.1, 1137.0], [78.2, 1137.0], [78.3, 1137.0], [78.4, 1137.0], [78.5, 1138.0], [78.6, 1138.0], [78.7, 1138.0], [78.8, 1138.0], [78.9, 1138.0], [79.0, 1138.0], [79.1, 1138.0], [79.2, 1138.0], [79.3, 1138.0], [79.4, 1138.0], [79.5, 1138.0], [79.6, 1138.0], [79.7, 1191.0], [79.8, 1191.0], [79.9, 1191.0], [80.0, 1191.0], [80.1, 1191.0], [80.2, 1191.0], [80.3, 1191.0], [80.4, 1191.0], [80.5, 1197.0], [80.6, 1197.0], [80.7, 1197.0], [80.8, 1197.0], [80.9, 1199.0], [81.0, 1199.0], [81.1, 1199.0], [81.2, 1199.0], [81.3, 1243.0], [81.4, 1243.0], [81.5, 1243.0], [81.6, 1243.0], [81.7, 1243.0], [81.8, 1243.0], [81.9, 1243.0], [82.0, 1243.0], [82.1, 1260.0], [82.2, 1260.0], [82.3, 1260.0], [82.4, 1260.0], [82.5, 1262.0], [82.6, 1262.0], [82.7, 1262.0], [82.8, 1262.0], [82.9, 1276.0], [83.0, 1276.0], [83.1, 1276.0], [83.2, 1276.0], [83.3, 1277.0], [83.4, 1277.0], [83.5, 1277.0], [83.6, 1277.0], [83.7, 1277.0], [83.8, 1277.0], [83.9, 1277.0], [84.0, 1277.0], [84.1, 1278.0], [84.2, 1278.0], [84.3, 1278.0], [84.4, 1278.0], [84.5, 1278.0], [84.6, 1278.0], [84.7, 1278.0], [84.8, 1278.0], [84.9, 1284.0], [85.0, 1284.0], [85.1, 1284.0], [85.2, 1284.0], [85.3, 1315.0], [85.4, 1315.0], [85.5, 1315.0], [85.6, 1315.0], [85.7, 1356.0], [85.8, 1356.0], [85.9, 1356.0], [86.0, 1356.0], [86.1, 1389.0], [86.2, 1389.0], [86.3, 1389.0], [86.4, 1389.0], [86.5, 1389.0], [86.6, 1389.0], [86.7, 1389.0], [86.8, 1389.0], [86.9, 1399.0], [87.0, 1399.0], [87.1, 1399.0], [87.2, 1399.0], [87.3, 1426.0], [87.4, 1426.0], [87.5, 1426.0], [87.6, 1426.0], [87.7, 1427.0], [87.8, 1427.0], [87.9, 1427.0], [88.0, 1427.0], [88.1, 1479.0], [88.2, 1479.0], [88.3, 1479.0], [88.4, 1479.0], [88.5, 1742.0], [88.6, 1742.0], [88.7, 1742.0], [88.8, 1742.0], [88.9, 1744.0], [89.0, 1744.0], [89.1, 1744.0], [89.2, 1744.0], [89.3, 2082.0], [89.4, 2082.0], [89.5, 2082.0], [89.6, 2082.0], [89.7, 2342.0], [89.8, 2342.0], [89.9, 2342.0], [90.0, 2342.0], [90.1, 2466.0], [90.2, 2466.0], [90.3, 2466.0], [90.4, 2466.0], [90.5, 2535.0], [90.6, 2535.0], [90.7, 2535.0], [90.8, 2535.0], [90.9, 2877.0], [91.0, 2877.0], [91.1, 2877.0], [91.2, 2877.0], [91.3, 2923.0], [91.4, 2923.0], [91.5, 2923.0], [91.6, 2923.0], [91.7, 2940.0], [91.8, 2940.0], [91.9, 2940.0], [92.0, 2940.0], [92.1, 3146.0], [92.2, 3146.0], [92.3, 3146.0], [92.4, 3146.0], [92.5, 3212.0], [92.6, 3212.0], [92.7, 3212.0], [92.8, 3212.0], [92.9, 3553.0], [93.0, 3553.0], [93.1, 3553.0], [93.2, 3553.0], [93.3, 3555.0], [93.4, 3555.0], [93.5, 3555.0], [93.6, 3555.0], [93.7, 3712.0], [93.8, 3712.0], [93.9, 3712.0], [94.0, 3712.0], [94.1, 3874.0], [94.2, 3874.0], [94.3, 3874.0], [94.4, 3874.0], [94.5, 3965.0], [94.6, 3965.0], [94.7, 3965.0], [94.8, 3965.0], [94.9, 4184.0], [95.0, 4184.0], [95.1, 4184.0], [95.2, 4184.0], [95.3, 4240.0], [95.4, 4240.0], [95.5, 4240.0], [95.6, 4240.0], [95.7, 4444.0], [95.8, 4444.0], [95.9, 4444.0], [96.0, 4444.0], [96.1, 4508.0], [96.2, 4508.0], [96.3, 4508.0], [96.4, 4508.0], [96.5, 4756.0], [96.6, 4756.0], [96.7, 4756.0], [96.8, 4756.0], [96.9, 4785.0], [97.0, 4785.0], [97.1, 4785.0], [97.2, 4785.0], [97.3, 5185.0], [97.4, 5185.0], [97.5, 5185.0], [97.6, 5185.0], [97.7, 5235.0], [97.8, 5235.0], [97.9, 5235.0], [98.0, 5235.0], [98.1, 5646.0], [98.2, 5646.0], [98.3, 5646.0], [98.4, 5646.0], [98.5, 5915.0], [98.6, 5915.0], [98.7, 5915.0], [98.8, 5915.0], [98.9, 5952.0], [99.0, 5952.0], [99.1, 5952.0], [99.2, 5952.0], [99.3, 6241.0], [99.4, 6241.0], [99.5, 6241.0], [99.6, 6241.0], [99.7, 6255.0], [99.8, 6255.0], [99.9, 6255.0], [100.0, 6255.0]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 36.0, "series": [{"data": [[0.0, 4.0], [600.0, 30.0], [700.0, 36.0], [800.0, 30.0], [900.0, 12.0], [1000.0, 12.0], [1100.0, 11.0], [1200.0, 10.0], [1300.0, 5.0], [1400.0, 3.0], [100.0, 8.0], [1700.0, 2.0], [2000.0, 1.0], [2300.0, 1.0], [2400.0, 1.0], [2500.0, 1.0], [2800.0, 1.0], [2900.0, 2.0], [3100.0, 1.0], [200.0, 10.0], [3200.0, 1.0], [3500.0, 2.0], [3700.0, 1.0], [3800.0, 1.0], [3900.0, 1.0], [4200.0, 1.0], [4100.0, 1.0], [4500.0, 1.0], [4400.0, 1.0], [300.0, 15.0], [4700.0, 2.0], [5100.0, 1.0], [5200.0, 1.0], [5600.0, 1.0], [5900.0, 2.0], [6200.0, 2.0], [400.0, 13.0], [500.0, 22.0]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 6200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 29.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 171.0, "series": [{"data": [[0.0, 50.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 171.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 29.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 2.1666666666666665, "minX": 1.79654874E12, "maxY": 15.913934426229504, "series": [{"data": [[1.7965488E12, 15.913934426229504], [1.79654874E12, 2.1666666666666665]], "isOverall": false, "label": "Login Load Users (50x5)", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7965488E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 110.5, "minX": 1.0, "maxY": 1862.1538461538462, "series": [{"data": [[2.0, 119.0], [3.0, 237.5], [4.0, 206.2], [5.0, 363.09090909090907], [6.0, 412.4545454545454], [7.0, 462.85714285714283], [8.0, 496.3333333333333], [9.0, 1230.2222222222222], [10.0, 1345.2500000000002], [11.0, 1273.8181818181818], [12.0, 734.9166666666667], [13.0, 1414.3333333333333], [14.0, 1183.9166666666665], [15.0, 1442.875], [1.0, 110.5], [16.0, 825.9999999999999], [17.0, 1862.1538461538462], [18.0, 798.6], [19.0, 1429.1538461538462], [20.0, 1202.3], [21.0, 1434.8636363636365], [22.0, 735.5], [23.0, 928.6666666666666], [24.0, 1554.9999999999998], [25.0, 1473.230769230769], [26.0, 1704.3], [27.0, 1038.0769230769229], [28.0, 848.0]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}, {"data": [[15.583999999999993, 1090.1000000000006]], "isOverall": false, "label": "POST /api/auth/login-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 28.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 24.0, "minX": 1.79654874E12, "maxY": 2867.0, "series": [{"data": [[1.7965488E12, 2867.0], [1.79654874E12, 70.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7965488E12, 976.0], [1.79654874E12, 24.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7965488E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 108.83333333333334, "minX": 1.79654874E12, "maxY": 1114.2295081967216, "series": [{"data": [[1.7965488E12, 1114.2295081967216], [1.79654874E12, 108.83333333333334]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7965488E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 108.83333333333334, "minX": 1.79654874E12, "maxY": 1114.1926229508201, "series": [{"data": [[1.7965488E12, 1114.1926229508201], [1.79654874E12, 108.83333333333334]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7965488E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.10245901639344267, "minX": 1.79654874E12, "maxY": 1.8333333333333335, "series": [{"data": [[1.7965488E12, 0.10245901639344267], [1.79654874E12, 1.8333333333333335]], "isOverall": false, "label": "POST /api/auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7965488E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 69.0, "minX": 1.79654874E12, "maxY": 6255.0, "series": [{"data": [[1.7965488E12, 6255.0], [1.79654874E12, 142.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7965488E12, 72.0], [1.79654874E12, 69.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7965488E12, 2500.5], [1.79654874E12, 142.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7965488E12, 6110.9500000000035], [1.79654874E12, 142.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7965488E12, 747.5], [1.79654874E12, 112.5]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7965488E12, 4226.0], [1.79654874E12, 142.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7965488E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 112.5, "minX": 4.0, "maxY": 1007.0, "series": [{"data": [[16.0, 853.0], [4.0, 261.5], [17.0, 472.0], [9.0, 725.0], [18.0, 1007.0], [19.0, 884.0], [10.0, 765.0], [11.0, 770.0], [6.0, 112.5], [12.0, 874.0], [13.0, 398.0], [15.0, 765.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 19.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 112.5, "minX": 4.0, "maxY": 1007.0, "series": [{"data": [[16.0, 853.0], [4.0, 261.5], [17.0, 472.0], [9.0, 725.0], [18.0, 1007.0], [19.0, 884.0], [10.0, 765.0], [11.0, 769.0], [6.0, 112.5], [12.0, 874.0], [13.0, 398.0], [15.0, 765.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 19.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.15, "minX": 1.79654874E12, "maxY": 4.016666666666667, "series": [{"data": [[1.7965488E12, 4.016666666666667], [1.79654874E12, 0.15]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7965488E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.1, "minX": 1.79654874E12, "maxY": 4.066666666666666, "series": [{"data": [[1.7965488E12, 4.066666666666666], [1.79654874E12, 0.1]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7965488E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.1, "minX": 1.79654874E12, "maxY": 4.066666666666666, "series": [{"data": [[1.7965488E12, 4.066666666666666], [1.79654874E12, 0.1]], "isOverall": false, "label": "POST /api/auth/login-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7965488E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.1, "minX": 1.79654874E12, "maxY": 4.066666666666666, "series": [{"data": [[1.7965488E12, 4.066666666666666], [1.79654874E12, 0.1]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7965488E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

