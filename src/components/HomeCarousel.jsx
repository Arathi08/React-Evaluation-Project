import { Carousel, Image } from "react-bootstrap";
import './HomeCarousel.css'

function HomeCarousel() {
    return (
        <>
            <Carousel className="bg">
                <Carousel.Item>
                    <Image src='/images/slides/shopslide2.avif' alt='slide-01' className='w-100 home-carousel mt-3'  />
                    <Carousel.Caption>
                        
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    
                    <Image src='/images/slides/shopslide3.jpg' alt='slide-03' className='w-100 home-carousel mt-3' />
                </Carousel.Item>
                <Carousel.Item>
                    <Image src='/images/slides/shopslide1.jpg' alt='slide-02' className='w-100 home-carousel mt-3' />
                    <Carousel.Caption>
                        
                    </Carousel.Caption>
                </Carousel.Item>
                
            </Carousel>
        </>
    )
}
export default HomeCarousel;