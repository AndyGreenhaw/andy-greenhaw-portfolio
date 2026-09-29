import '../styles/LitigationExperience.scss';
import { Link } from 'react-router-dom';



function LitigationExperience() {
  return (
    <main className="litigationPage">

        {/* HOMEPAGE LINK BUTTON */}
        <Link to="/" className="backHome">
        ← Back to Home
        </Link>

        {/* INTRO */}
        <section className="litigationIntro">
            <p className="eyebrow">Courtroom Communication Technology</p>

            <h1>
                Courtroom Communication Technology
            </h1>

            <div className="video">
            <iframe
                src="https://www.youtube.com/embed/Ybo2dYspd6s"
                title="Courtroom Communication Technology"
                allowFullScreen
            />
            </div>

            <div className="copy">
            <p>
                High Impact (now MediVisuals) specializes in cutting-edge courtroom
                communication technology used in cases involving extreme complexity,
                catastrophic injury, and gross negligence. I worked with attorneys, medical experts, reconstruction 
                specialists, illustrators, animators, and software developers to turn complex evidence 
                into powerful presentations compiled into custom applications. My roles varied daily,
                working as a developer, animator, strategist, and also using my journalism background to write our weekly
                case studies, write SEO copy for our enormously diverse online content, and hammer out demo reels 
                with our latest-and-greatest work (such as this one above). 
            </p>
            </div>
        </section>

        {/* DIGITAL INJURY SUMMARY */}
        <section className="project">
            <h2>Digital Injury Summary</h2>

            <div className="video">
                <iframe
                src="https://www.youtube.com/embed/6T8yedKRQOQ"
                title="Digital Injury Summary"
                allowFullScreen
                />
            </div>

            <div className="copy">
                <p>
                    The Digital Injury Summary is a locally deployed frontend application that
                    organizes an attorney's injury exhibits into a touchscreen
                    presentation for use at trial. These highly custom applications were built with a 
                    wide variety of interactive features limited only by imagination and accuracy.
                </p>

                <p>
                    I worked on configuring these applications with the appropriate
                    case materials and developing custom functionality. One example was
                    an interactive brain injury presentation where we stacked medical
                    illustrations at different depths. The presenter could drag through
                    the layers of the brain and focus the presentation on specific
                    anatomical areas and injuries (similar to this jaw injury above at 0:58 but with more features and layers).
                </p>

                <p>
                This work required technical implementation of a variety of media into our foundational application framework,
                and adding custom interactive features to present resources in a variety of open-ended ways - with an
                understanding of how attorneys needed to access, navigate, and explain their evidence.
                </p>
            </div>
        </section>


        {/* ACCIDENT RECONSTRUCTION */}
        <section className="project">
            <h2>Accident Reconstruction</h2>

            <div className="video">
                <iframe
                    src="https://www.youtube.com/embed/v8woRZZ1yK8"
                    title="Collision Reconstruction"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            </div>

            <div className="copy">
                <p>
                Accident reconstruction is a specialized field that uses detailed
                collision data to determine how an accident occurred. That analysis
                can then be translated into simulation data describing the movement,
                timing, positioning, and forces involved in the collision (explained 
                in the video above, which I actually produced).
                </p>

                <p>
                Our team would take that data and combine it with additional
                information gathered from the scene, including 3D scans. We could
                then construct an accurate three-dimensional recreation of the
                collision and visualize the event from virtually any useful
                perspective.
                </p>

                <p>
                From there, we refined the visualization by building environmental
                objects and terrain, adding realism, and developing secondary
                infographic elements that explained important points in the case.
                I worked across several stages of this process and also helped
                integrate reconstruction materials into the Digital Injury Summary
                applications used by attorneys.
                </p>
            </div>
        </section>

        {/* VIRTUAL REALITY */}
        <section className="project">
            <h2>Virtual Reality</h2>

            <div className="video">
                <iframe
                src="https://www.youtube.com/embed/4QTJqaq32O4"
                title="Virtual Reality in Litigation"
                allowFullScreen
                />
            </div>

            <div className="copy">
                <p>
                Virtual reality gave us an open-ended platform for cases where
                experiencing a particular environment or perspective could
                communicate something that traditional exhibits could not. I 
                worked on some of these exhibits and produced the video above
                that hypes it up. 
                </p>

                <p>
                One exhibit I worked on involved collaborating with medical experts
                to recreate the visual impairment experienced by a child whose
                brain tumor had been misdiagnosed. We built a three-dimensional
                recreation of Yankee Stadium, giving the viewer recognizable
                distances and locations from which the effects of the impairment
                could be demonstrated.
                </p>

                <p>
                Using data provided by doctors, the experience manipulated color,
                saturation, obstruction, blurring, and distortion to reproduce the
                impairment with medically reviewed accuracy. The presenter could
                change the viewer's location, adjust the progression of the
                impairment, and compare different views side by side.
                </p>

                <p>
                The exhibit was ultimately used in a case that resulted in a
                substantial confidential settlement.
                </p>
            </div>
        </section>

        {/* DIGISTRIP */}
        <section className="project">
            <h2>DigiStrip</h2>

            <div className="video">
                <iframe
                    src="https://www.youtube.com/embed/DVVoi20QV28?si=QL1yi0rG_e4GmmeD"
                    title="Digital Injury Summary"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            </div>
        

            <div className="copy">
                <p>
                DigiStrip is an interactive application used in birth-injury cases.
                It presents a scrolling fetal heart monitor strip that allows an
                attorney to compare the baby's heartbeat with the mother's
                contractions while presenting the evidence.
                </p>

                <p>
                Presenters could play, pause, rewind, and annotate the strip as they
                moved through the timeline. I worked on many of these applications,
                gathering and compiling case resources, integrating them into the
                presentation, and synchronizing the materials with the appropriate
                features.
                </p>

                <p>
                We also created preconfigured presentation and annotation sequences.
                An attorney could trigger a sequence and have the application move
                through specific portions of the evidence and annotate important
                details automatically, creating a more controlled, hands-off
                presentation.
                </p>
            </div>
        </section>


        {/* CUSTOM DEVELOPMENT */}
        <section className="project finalProject">
            <h2>Custom Interactive Exhibits</h2>

            <div className="video">
                <iframe
                    src="https://www.youtube.com/embed/qAq2udnigEU"
                    title="Custom Interactive Exhibit"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            </div>

            <div className="copy">
                <p>
                Much of our work did not fit neatly into an existing product. The
                goal was often simply to determine the most effective way to
                communicate a particular piece of evidence and then build the
                technology required to do it.
                </p>

                <p>
                That could mean customizing products such as the Digital Injury
                Summary or DigiStrip, or developing something entirely new. One
                project, for example, involved an interactive three-dimensional
                heart that could be manipulated on a touchscreen. A presenter could
                rotate the heart, open it to examine internal anatomy and functions
                in motion, compare important details, and control different aspects
                of the visualization during the presentation.
                </p>

                <p>
                The projects varied dramatically, but the underlying skill was
                consistent: understanding complicated subject matter, identifying
                what needed to be communicated, and helping build an interactive
                experience capable of communicating it.
                </p>
            </div>
        </section>
    </main>
  );
}

export default LitigationExperience;