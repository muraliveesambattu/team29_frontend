import { Component } from "react";

export class CondtionalRendering extends Component {
    constructor() {
        super();
        this.state = {
            showImage: true,
            showFlowers: false
        }
    }
    render() {
        return <div>
            {/* {this.state.showImage  && <img src="https://media.istockphoto.com/id/1403500817/photo/the-craggies-in-the-blue-ridge-mountains.jpg?s=612x612&w=0&k=20&c=N-pGA8OClRVDzRfj_9AqANnOaDS3devZWwrQNwZuDSk=" alt="" />} */}
            {this.state.showFlowers ?
                <img src="https://t3.ftcdn.net/jpg/07/12/99/22/360_F_712992290_txDMx5IZuudkzYRUDZWT5zLLKFgQsqGD.jpg" />
                : <img src="https://media.istockphoto.com/id/618725414/photo/turquoise-water-of-kuang-si-waterfall-luang-prabang-laos.jpg?s=612x612&w=0&k=20&c=Ou7-HrEn37O1hDKKuHsYBHmzwoWzmakbej9D0VsCl8g=" />}
        </div>
    }
}